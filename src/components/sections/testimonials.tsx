import { VideoReviewCard } from "@/components/sections/video-review-card";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRating } from "@/components/ui/star-rating";
import { reviewSummary, reviews, videoReviews } from "@/lib/constants";

export function Testimonials() {
  return (
    <section className="py-10 sm:py-14" id="reviews">
      <Container className="flex flex-col gap-4 sm:gap-6">
        <SectionHeading
          title="Mẹ Bỉm Tin Dùng"
          meta={
            <span className="flex items-center gap-1.5">
              <StarRating rating={reviewSummary.rating} size={18} />
              <span className="text-label-lg text-brand-strong">
                {reviewSummary.score}
              </span>
            </span>
          }
        />

        <div className="grid gap-2 sm:gap-4 lg:grid-cols-2">
          <ul className="grid grid-cols-2 gap-2 sm:gap-4">
            {videoReviews.map((review) => (
              <li key={review.id}>
                <VideoReviewCard review={review} />
              </li>
            ))}
          </ul>

          <ul className="flex flex-col gap-2 sm:gap-4">
            {reviews.map((review) => (
              <li key={review.id} className="h-full">
                <Card padding="lg" className="flex h-full flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="flex size-9 items-center justify-center rounded-pill bg-brand-soft text-label-lg text-brand-strong">
                        {review.initials}
                      </span>
                      <div>
                        <p className="text-label-lg text-ink">{review.author}</p>
                        <span className="inline-flex items-center gap-1 text-label-sm text-clinical">
                          <Icon name="verified" size={14} />
                          {review.verifiedLabel}
                        </span>
                      </div>
                    </div>
                    <StarRating rating={review.rating} />
                  </div>
                  <p className="text-body-md text-ink-soft">
                    &ldquo;{review.body}&rdquo;
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
