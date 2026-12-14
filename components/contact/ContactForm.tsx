"use client";

import { Send, User, Mail, MessageSquare } from "lucide-react";
import DOMPurify from "dompurify";
import { useState } from "react";
import { toast } from "react-toastify";

import { Button } from "@/components/primitives/Button";

type FormState = {
  name: string;
  email: string;
  message: string;
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const sanitizeField = (input: string) =>
        DOMPurify.sanitize(input, { ALLOWED_TAGS: ["b", "i", "a"] });

      const sanitizedFormData = {
        name: sanitizeField(formData.name),
        email: sanitizeField(formData.email),
        message: sanitizeField(formData.message),
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sanitizedFormData),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.message || "Failed to submit the form.");
      }

      toast.success("Form submitted successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "An unexpected error occurred. Please try again.";
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mb-6 border-b border-line pb-4">
        <h2 className="mb-2 text-base font-semibold text-hi">
          Send me a message
        </h2>
        <p className="text-caption text-mid">
          I&apos;ll get back to you as soon as possible
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block font-mono text-xs text-mid"
          >
            Your Name
          </label>
          <div className="relative">
            <input
              id="contact-name"
              type="text"
              name="name"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="peer w-full rounded-control border border-line bg-surface-2 py-3 pl-10 pr-3 text-sm text-hi transition-colors duration-200 placeholder:text-low focus:border-accent-line"
            />
            <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-low peer-focus:text-accent" />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block font-mono text-xs text-mid"
          >
            Your Email
          </label>
          <div className="relative">
            <input
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="peer w-full rounded-control border border-line bg-surface-2 py-3 pl-10 pr-3 text-sm text-hi transition-colors duration-200 placeholder:text-low focus:border-accent-line"
            />
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-low peer-focus:text-accent" />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block font-mono text-xs text-mid"
          >
            Your Message
          </label>
          <div className="relative">
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              required
              rows={6}
              className="peer min-h-33 w-full resize-none rounded-control border border-line bg-surface-2 py-3 pl-10 pr-3 text-sm text-hi transition-colors duration-200 placeholder:text-low focus:border-accent-line"
            />
            <MessageSquare className="pointer-events-none absolute left-3 top-4 h-4 w-4 text-low peer-focus:text-accent" />
          </div>
        </div>

        {errorMessage ? (
          <p role="alert" className="text-sm text-red-400">
            {errorMessage}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          className="w-full justify-center py-3 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-b-2 border-current"
              />
              <span>Sending</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send message</span>
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
