function jsonResponse(body, status = 200, cacheControl = "no-store") {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheControl,
      "X-Content-Type-Options": "nosniff",
    },
  });
}

async function getAccessToken(env) {
  const body = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    client_secret: env.GOOGLE_CLIENT_SECRET,
    refresh_token: env.GOOGLE_REFRESH_TOKEN,
    grant_type: "refresh_token",
  });

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  if (!response.ok) {
    throw new Error("Google authorization failed");
  }

  const data = await response.json();

  if (!data.access_token) {
    throw new Error("Google did not return an access token");
  }

  return data.access_token;
}

function normalizeLocationName(value) {
  const trimmed = value.trim().replace(/^\/+|\/+$/g, "");
  return trimmed.startsWith("locations/") ? trimmed : `locations/${trimmed}`;
}

export async function onRequestGet(context) {
  const { env, request } = context;
  const required = [
    "GOOGLE_CLIENT_ID",
    "GOOGLE_CLIENT_SECRET",
    "GOOGLE_REFRESH_TOKEN",
    "GOOGLE_LOCATION_ID",
  ];

  if (required.some((key) => !env[key])) {
    return jsonResponse(
      { error: "Google review sync is not configured" },
      503,
    );
  }

  const cache = caches.default;
  const requestUrl = new URL(request.url);
  const cacheKey = new Request(`${requestUrl.origin}/api/google-reviews?cached=1`);
  const cached = await cache.match(cacheKey);

  if (cached) return cached;

  try {
    const accessToken = await getAccessToken(env);
    const locationName = normalizeLocationName(env.GOOGLE_LOCATION_ID);
    const reviewsUrl = new URL(
      `https://businessprofilereviews.googleapis.com/v1alpha/${locationName}/reviews`,
    );
    reviewsUrl.searchParams.set("pageSize", "6");
    reviewsUrl.searchParams.set("orderBy", "updateTime desc");

    const summaryUrl = `https://businessprofilereviews.googleapis.com/v1alpha/${locationName}/reviewSummary`;

    const [reviewsResponse, summaryResponse] = await Promise.all([
      fetch(reviewsUrl, {
        headers: { Authorization: `Bearer ${accessToken}` },
      }),
      fetch(summaryUrl, {
        headers: { Authorization: `Bearer ${accessToken}` },
      }),
    ]);

    if (!reviewsResponse.ok) {
      throw new Error("Google review request failed");
    }

    const reviewsData = await reviewsResponse.json();
    const summaryData = summaryResponse.ok ? await summaryResponse.json() : null;

    const payload = {
      reviews: (reviewsData.reviews || []).map((review) => ({
        id: review.reviewId || review.name,
        author: review.reviewer?.displayName,
        profilePhotoUri: review.reviewer?.profilePhotoUri,
        rating: Number(review.starRating),
        comment: review.comment,
        createTime: review.createTime,
        updateTime: review.updateTime,
      })),
      summary: summaryData
        ? {
            averageRating: summaryData.averageRating,
            reviewCount: summaryData.reviewCount,
          }
        : null,
    };

    const response = jsonResponse(
      payload,
      200,
      "public, max-age=3600, s-maxage=21600, stale-while-revalidate=86400",
    );

    context.waitUntil(cache.put(cacheKey, response.clone()));

    return response;
  } catch {
    return jsonResponse(
      { error: "Google reviews are temporarily unavailable" },
      502,
      "public, max-age=300",
    );
  }
}
