"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/lib/constants";
import type { VideoReview } from "@/types";

interface VideoReviewCardProps {
  review: VideoReview;
}

export function VideoReviewCard({ review }: VideoReviewCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative h-44 w-full overflow-hidden rounded-card border border-line shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-strong sm:h-64"
      >
        <Image
          src={review.thumbnail}
          alt={review.thumbnailAlt}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-ink/25">
          <span className="flex size-11 items-center justify-center rounded-pill bg-white/90 text-brand shadow-float">
            <Icon name="play" size={24} className="fill-brand" />
          </span>
        </span>
        <span className="absolute inset-x-2 bottom-2 truncate text-left text-label-sm text-white">
          {review.author}
        </span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setOpen(false);
        }}
        className="m-auto w-[min(92vw,34rem)] rounded-card bg-surface p-0 shadow-float backdrop:bg-ink/60"
      >
        <div className="flex flex-col gap-4 p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <p className="text-title-lg text-ink">
              Review của {review.author}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-label-md text-ink-soft hover:text-ink"
            >
              Đóng
            </button>
          </div>

          {review.videoUrl ? (
            <div className="aspect-video overflow-hidden rounded-btn bg-ink">
              <iframe
                src={review.videoUrl}
                title={`Video review của ${review.author}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
                className="size-full"
              />
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="relative h-56 overflow-hidden rounded-btn">
                <Image
                  src={review.thumbnail}
                  alt={review.thumbnailAlt}
                  fill
                  sizes="34rem"
                  className="object-cover"
                />
              </div>
              <p className="text-body-md text-ink-soft">
                Video đầy đủ đang được biên tập. Mẹ muốn nghe trực tiếp trải
                nghiệm của mẹ khác? Chuyên viên sẽ gửi clip qua Zalo ngay.
              </p>
              <ButtonLink
                href={siteConfig.zaloUrl}
                target="_blank"
                rel="noreferrer noopener"
                size="lg"
              >
                <Icon name="chat" />
                Nhận clip qua Zalo
              </ButtonLink>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
