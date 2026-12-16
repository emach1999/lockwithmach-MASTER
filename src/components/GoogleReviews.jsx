import { ExternalLink, Star } from "lucide-react";
import { useEffect, useState } from "react";

const GOOGLE_REVIEW_LINK = "https://g.page/r/CQJzEQE4k5ShEAE/review";

const fallbackReviews = [
  {
    id: "dane-mcmahon",
    author: "Dane McMahon",
    rating: 5,
    comment:
      "Eric Mach was an old football coach of mine. He helped me get into my current home that I now share with my wife. He is a great coach and a better man. There is no one else I trust more to go into business with. Coach Mach is the man!",
    dateLabel: "Google review",
  },
  {
    id: "ryan-fry",
    author: "Ryan Fry",
    rating: 5,
    comment:
      "Eric is not only a great friend and human being, but is an outstanding Loan Originator. For my wife and I, it was a no brainer for us to utilize Eric to assist us with our needs. He listened to what we needed, he worked extremely hard to find us a solution, and was a great communicator through the entire process. I would highly recommend Eric for any of your mortgage needs. #lockwithmach",
    dateLabel: "Google review",
  },
  {
    id: "james-carr",
    author: "James Carr",
    rating: 5,
    comment:
      "Refinancing my home felt intimidating at first, but this company made the entire process an absolute breeze from day one! Their team is truly second to none—they walked me through every option, locked in an unbeatable rate, and answered every question within minutes. I never once felt like just another file on a desk. From application to closing, everything moved ahead of schedule with zero hidden surprises and total transparency. Their level of professionalism, speed, and genuine care is unmatched in the industry. I’m now saving hundreds every month and couldn’t recommend them more highly!",
    dateLabel: "Google review",
  },
];

function formatReviewDate(value) {
  if (!value) return "Google review";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Google review";

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(date);
}

function GoogleReviews() {
  const [reviews, setReviews] = useState(fallbackReviews);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadReviews() {
      try {
        const response = await fetch("/api/google-reviews", {
          headers: { Accept: "application/json" },
        });

        if (!response.ok) return;

        const data = await response.json();

        if (!isMounted || !Array.isArray(data.reviews) || !data.reviews.length) {
          return;
        }

        setReviews(
          data.reviews.slice(0, 6).map((review, index) => ({
            id: review.id || `${review.author || "review"}-${index}`,
            author: review.author || "Google reviewer",
            rating: Number(review.rating) || 5,
            comment: review.comment || "",
            dateLabel: formatReviewDate(review.updateTime || review.createTime),
            profilePhotoUri: review.profilePhotoUri || "",
          })),
        );

        if (data.summary) setSummary(data.summary);
      } catch {
        // The verified static reviews remain visible if Google is unavailable.
      }
    }

    loadReviews();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="google-reviews-section" aria-labelledby="google-reviews-heading">
      <div className="section-heading section-heading-centered">
        <p className="eyebrow">Verified Client Feedback</p>

        <h2 id="google-reviews-heading">What Clients Say About Working With Eric</h2>

        <p>
          Real feedback from borrowers who trusted Eric and Mortgage PRO Loan
          Services to help them navigate an important financial decision.
        </p>

        {summary?.averageRating && summary?.reviewCount ? (
          <p className="google-review-summary">
            <strong>{summary.averageRating} out of 5</strong> based on{" "}
            {summary.reviewCount} Google reviews
          </p>
        ) : null}
      </div>

      <div className="google-reviews-grid">
        {reviews.map((review) => (
          <article className="google-review-card" key={review.id}>
            <div className="google-review-topline">
              {review.profilePhotoUri ? (
                <img
                  className="google-review-avatar"
                  src={review.profilePhotoUri}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="google-review-avatar google-review-initial" aria-hidden="true">
                  {review.author.charAt(0)}
                </span>
              )}

              <div>
                <h3>{review.author}</h3>
                <p>{review.dateLabel}</p>
              </div>
            </div>

            <div className="google-review-stars" aria-label={`${review.rating} out of 5 stars`}>
              {Array.from({ length: 5 }, (_, index) => (
                <Star
                  key={`${review.id}-star-${index}`}
                  size={19}
                  fill={index < review.rating ? "currentColor" : "none"}
                  aria-hidden="true"
                />
              ))}
            </div>

            <p className="google-review-text">“{review.comment}”</p>

            <span className="google-review-source">Posted on Google</span>
          </article>
        ))}
      </div>

      <div className="google-reviews-actions">
        <a
          className="button button-primary"
          href={GOOGLE_REVIEW_LINK}
          target="_blank"
          rel="noreferrer"
        >
          Leave a Google Review
          <ExternalLink size={18} aria-hidden="true" />
        </a>
      </div>

      <p className="testimonial-disclaimer">
        Testimonials reflect individual customer experiences. Loan programs,
        rates, savings, timelines, and results vary based on individual
        circumstances and market conditions.
      </p>
    </section>
  );
}

export default GoogleReviews;
