"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

type Status = "idle" | "sending" | "sent" | "error";

const labelClass = "flex flex-col gap-1 text-sm text-light-blue";
// 16px text on purpose: iPhones zoom the page in when a field's text is smaller.
const fieldClass =
  "w-full rounded-none border-b-2 border-blue/25 bg-transparent py-2 text-base text-blue outline-none transition-colors focus:border-rose";

export default function ContactForm() {
  const t = useTranslations("Contact");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(`Contact form failed: ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      // Whatever they typed stays in the form so they can try again.
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative flex flex-col gap-6">
      <label className={labelClass}>
        {t("name")}
        <input name="name" type="text" autoComplete="name" required maxLength={100} className={fieldClass} />
      </label>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-x-(--gutter)">
        <label className={labelClass}>
          {t("email")}
          <input name="email" type="email" autoComplete="email" required maxLength={254} className={fieldClass} />
        </label>
        <label className={labelClass}>
          {t("phone")}
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} className={fieldClass} />
        </label>
      </div>
      <label className={labelClass}>
        {t("message")}
        <textarea name="message" rows={5} required maxLength={5000} className={`${fieldClass} resize-y`} />
      </label>

      {/* Spam trap: hidden from people, but bots tend to fill it in. */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-xs leading-snug text-light-blue">
        {t.rich("privacyNote", {
          link: (chunks) => (
            <Link href="/privacy" className="underline underline-offset-2 hover:text-rose transition-colors">
              {chunks}
            </Link>
          ),
        })}
      </p>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-rose text-neutral font-fisterra text-lg leading-none px-5 py-3 cursor-pointer hover:bg-blue transition-colors duration-300 disabled:opacity-60 disabled:cursor-default"
        >
          {status === "sending" ? t("sending") : t("send")}
        </button>
        <p role="status" className={`text-sm ${status === "error" ? "text-rose" : "text-light-blue"}`}>
          {status === "sent" && t("sent")}
          {status === "error" && t("error")}
        </p>
      </div>
    </form>
  );
}
