import { Fragment } from "react";
import type { JourneyStatus } from "@/types/database";

export const JOURNEY_STEPS: { key: JourneyStatus; label: string; note: string }[] = [
  { key: "received", label: "Received", note: "Your companion is in our care." },
  { key: "in_care", label: "In care", note: "Their cremation is gently underway." },
  { key: "complete", label: "Complete", note: "Your companion is home with us." },
  { key: "ready", label: "Ready", note: "Ashes and keepsakes ready for you." },
];

export function JourneyTimeline({
  current = "received",
  dark = false,
}: {
  current?: JourneyStatus;
  dark?: boolean;
}) {
  const currentIndex = JOURNEY_STEPS.findIndex((s) => s.key === current);

  return (
    <ol className="flex items-start">
      {JOURNEY_STEPS.map((step, i) => {
        const done = i <= currentIndex;
        return (
          <Fragment key={step.key}>
            <li className="flex flex-1 flex-col items-center gap-2 px-1 text-center">
              <span
                className="h-[18px] w-[18px] rounded-full"
                style={{
                  background: done ? "#B0894F" : dark ? "transparent" : "#FFFFFF",
                  border: done ? "none" : "2px solid " + (dark ? "#5A5A57" : "#DAD5C9"),
                }}
              />
              <span
                className="text-[12px] font-semibold"
                style={{ color: done ? (dark ? "#F4EFE6" : "#2E2E2E") : "#9A9892" }}
              >
                {step.label}
              </span>
            </li>
            {i < JOURNEY_STEPS.length - 1 && (
              <span
                aria-hidden
                className="mt-[9px] h-0.5 flex-1"
                style={{ background: i < currentIndex ? "#B0894F" : dark ? "#5A5A57" : "#DAD5C9" }}
              />
            )}
          </Fragment>
        );
      })}
    </ol>
  );
}
