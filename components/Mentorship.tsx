"use client";

import { useEffect, useRef, useState } from "react";
import { mentorshipAreas } from "@/data/mentorship";
import { SECTION_IDS } from "@/data/navigation";
import Section from "@/components/Section";
import MentorshipForm from "@/components/MentorshipForm";
import ConfettiText from "@/components/ConfettiText";
import CardContourGlow from "@/components/CardContourGlow";

const FORM_ID = "mentorship-form";

const Mentorship = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const sentRef = useRef<HTMLParagraphElement>(null);

  // The form (and the button that had focus) is gone once a request is
  // sent, so hand focus to the confirmation instead of dropping it.
  useEffect(() => {
    if (isSent) sentRef.current?.focus();
  }, [isSent]);

  return (
    <Section id={SECTION_IDS.mentorship} title="Mentorship">
      <p className="leading-relaxed">
        I enjoy helping newer developers find their footing, so I offer{" "}
        <ConfettiText className="cursor-default font-semibold text-accent">
          100% free
        </ConfettiText>{" "}
        mentorship to junior engineers and students:
      </p>
      <dl className="mt-6 space-y-5">
        {mentorshipAreas.map((area) => (
          <div
            key={area.id}
            className="sm:grid sm:grid-cols-[11rem_1fr] sm:gap-x-6"
          >
            <dt className="font-medium text-foreground">{area.title}</dt>
            <dd className="mt-1 leading-relaxed sm:mt-0">{area.description}</dd>
          </div>
        ))}
      </dl>
      {isSent ? (
        <p
          ref={sentRef}
          tabIndex={-1}
          role="status"
          className="mt-8 border-t border-border pt-8 leading-relaxed"
        >
          <strong className="font-semibold text-foreground">
            Request sent.
          </strong>{" "}
          I&apos;ll get back to you soon.
        </p>
      ) : (
        <>
          <p className="mt-8">
            <span className="relative inline-block">
              {/* contour glow: it shows through the button, which has no
                  fill while the glow is up, and fades out just past its
                  edge. Pointing at the button raises a hill under the
                  cursor. */}
              {!isOpen && (
                <span
                  aria-hidden="true"
                  className="contour-halo pointer-events-none absolute -inset-x-8 -inset-y-6"
                >
                  <CardContourGlow variant="compact" />
                </span>
              )}
              <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-expanded={isOpen}
                aria-controls={FORM_ID}
                className={`btn btn-secondary relative ${
                  isOpen
                    ? ""
                    : "bg-transparent hover:border-foreground hover:bg-transparent"
                }`}
              >
                {isOpen ? "Close the request form" : "Request mentorship"}
              </button>
            </span>
          </p>
          <div id={FORM_ID}>
            {isOpen && <MentorshipForm onSent={() => setIsSent(true)} />}
          </div>
        </>
      )}
    </Section>
  );
};

export default Mentorship;
