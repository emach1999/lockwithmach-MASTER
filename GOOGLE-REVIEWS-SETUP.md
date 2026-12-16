# Automatic Google Review Sync

The website displays three verified Google reviews immediately. It will switch
to the newest reviews from Eric's verified Google Business Profile after the
Google connection below is authorized.

## Cloudflare environment variables

Add these as encrypted secrets for both Production and Preview:

- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_REFRESH_TOKEN`
- `GOOGLE_LOCATION_ID`

Never commit the values of these secrets to GitHub.

## Google configuration

1. Use the Google account that manages Eric Mach's verified Business Profile.
2. Create or select a Google Cloud project.
3. Request access to the Google Business Profile APIs if the project has zero
   quota.
4. Enable the Business Profile Reviews API.
5. Create OAuth 2.0 credentials and authorize the
   `https://www.googleapis.com/auth/business.manage` scope.
6. Obtain a long-lived refresh token and the Business Profile location ID.
7. Save the four values as Cloudflare environment variables.
8. Redeploy the current production commit.

## How it works

- The Cloudflare Pages Function at `/api/google-reviews` requests the six most
  recently updated reviews.
- Cloudflare caches the response for six hours to reduce Google API traffic.
- If Google is unavailable or authorization is incomplete, the three verified
  reviews stored in the website remain visible.
- New reviews normally appear after the cache refreshes and the site receives
  another visit.
