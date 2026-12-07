"use client";

import { FormEvent, useState } from "react";
import { MAX_RESUME_SIZE_BYTES } from "@/lib/mentorshipValidation";

type Status = "idle" | "submitting" | "error";

const labelClasses = "mb-1.5 block text-sm font-medium text-foreground";

const errorClasses = "mt-1.5 text-sm text-danger";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type CheckboxOption = {
  name: "resumeReview" | "coaching" | "advice";
  label: string;
};

const CHECKBOX_OPTIONS: CheckboxOption[] = [
  { name: "resumeReview", label: "Resume review" },
  { name: "coaching", label: "One-on-one coaching" },
  { name: "advice", label: "Career advice" },
];

const Checkbox = ({ name, label }: CheckboxOption) => (
  <label className="flex cursor-pointer items-center gap-2.5">
    <input
      type="checkbox"
      name={name}
      className="h-4 w-4 shrink-0 cursor-pointer accent-accent"
    />
    {label}
  </label>
);

const Optional = () => (
  <span className="font-normal text-muted"> (optional)</span>
);

interface MentorshipFormProps {
  /* called once the request has been accepted by the server */
  onSent: () => void;
}

const MentorshipForm = ({ onSent }: MentorshipFormProps) => {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [checkboxError, setCheckboxError] = useState("");
  const [fileError, setFileError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNameError("");
    setEmailError("");
    setCheckboxError("");
    setFileError("");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const focusField = (fieldName: string) => {
      const field = form.elements.namedItem(fieldName);
      if (field instanceof HTMLElement) field.focus();
    };

    const name = String(formData.get("name") ?? "").trim();
    if (!name) {
      setNameError("Name is required.");
      focusField("name");
      return;
    }

    const email = String(formData.get("email") ?? "").trim();
    if (!email) {
      setEmailError("Email is required.");
      focusField("email");
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
      setEmailError("Enter a valid email address.");
      focusField("email");
      return;
    }

    const resumeReview = formData.get("resumeReview") === "on";
    const coaching = formData.get("coaching") === "on";
    const advice = formData.get("advice") === "on";
    if (!resumeReview && !coaching && !advice) {
      setCheckboxError("Select at least one option.");
      focusField(CHECKBOX_OPTIONS[0].name);
      return;
    }

    const resume = formData.get("resume");
    if (resume instanceof File && resume.size > MAX_RESUME_SIZE_BYTES) {
      setFileError("Resume must be under 4MB.");
      focusField("resume");
      return;
    }

    formData.set("resumeReview", resumeReview ? "true" : "false");
    formData.set("coaching", coaching ? "true" : "false");
    formData.set("advice", advice ? "true" : "false");

    setStatus("submitting");

    try {
      const response = await fetch("/api/mentorship-request", {
        method: "POST",
        body: formData,
      });
      const body = await response.json();

      if (!response.ok || !body.ok) {
        setErrorMessage(
          body?.errors?.checkboxes ||
            body?.errors?.resume ||
            body?.errors?.name ||
            body?.errors?.email ||
            body?.errors?._global ||
            "Your request couldn't be sent. Try again in a moment."
        );
        setStatus("error");
        return;
      }

      onSent();
    } catch {
      setErrorMessage(
        "Your request couldn't be sent. Try again in a moment."
      );
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 max-w-lg space-y-5 border-t border-border pt-8"
      noValidate
    >
      <div
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="company">Company</label>
        <input type="text" id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" className={labelClasses}>
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoFocus
          autoComplete="name"
          aria-invalid={nameError ? true : undefined}
          aria-describedby={nameError ? "name-error" : undefined}
          className="field"
        />
        {nameError && (
          <p className={errorClasses} id="name-error">
            {nameError}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className={labelClasses}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={emailError ? true : undefined}
          aria-describedby={emailError ? "email-error" : undefined}
          className="field"
        />
        {emailError && (
          <p className={errorClasses} id="email-error">
            {emailError}
          </p>
        )}
      </div>

      <fieldset aria-describedby={checkboxError ? "checkbox-error" : undefined}>
        <legend className={labelClasses}>I&apos;m interested in</legend>
        <div className="space-y-2.5">
          {CHECKBOX_OPTIONS.map((option) => (
            <Checkbox key={option.name} {...option} />
          ))}
        </div>
        {checkboxError && (
          <p className={errorClasses} id="checkbox-error">
            {checkboxError}
          </p>
        )}
      </fieldset>

      <div>
        <label htmlFor="goals" className={labelClasses}>
          What are you looking for?
          <Optional />
        </label>
        <textarea id="goals" name="goals" rows={3} className="field" />
      </div>

      <div>
        <label htmlFor="skills" className={labelClasses}>
          Describe your current skills
          <Optional />
        </label>
        <textarea id="skills" name="skills" rows={3} className="field" />
      </div>

      <div>
        <label htmlFor="resume" className={labelClasses}>
          Resume
          <Optional />
        </label>
        <input
          id="resume"
          name="resume"
          type="file"
          accept=".pdf,.doc,.docx"
          aria-invalid={fileError ? true : undefined}
          aria-describedby={fileError ? "file-error resume-hint" : "resume-hint"}
          className="block w-full text-sm text-muted file:mr-3 file:h-9 file:cursor-pointer file:rounded-md file:border file:border-solid file:border-control file:bg-background file:px-3 file:text-sm file:font-medium file:text-foreground file:transition-colors file:duration-150 hover:file:bg-surface"
        />
        <p className="mt-1.5 text-sm text-muted" id="resume-hint">
          PDF, DOC, or DOCX, up to 4MB.
        </p>
        {fileError && (
          <p className={errorClasses} id="file-error">
            {fileError}
          </p>
        )}
      </div>

      {status === "error" && errorMessage && (
        <p className="text-sm text-danger" role="alert">
          {errorMessage}{" "}
          <a
            href="mailto:alexfrankcodes@gmail.com?subject=Mentorship Request"
            className="font-medium underline underline-offset-4"
          >
            Or email me directly
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn btn-primary"
      >
        {status === "submitting" ? "Sending…" : "Send request"}
      </button>
    </form>
  );
};

export default MentorshipForm;
