"use client";

import { useId, useState, type FormEvent } from "react";
import { CircleCheck } from "lucide-react";
import { site, whatsappHref } from "@/content/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const quantities = [
  "1,000 – 3,000 pieces (trial or boutique)",
  "5,000 – 10,000 pieces (standard retail)",
  "10,000 – 25,000 pieces (supermarket or chain)",
  "50,000+ pieces (container export)",
];

export const productInterests = [
  "Non-woven shopping bags",
  "POS thermal paper rolls",
  "Sugarcane bagasse tableware",
  "Several products / mixed container",
];

const field =
  "h-12 w-full rounded-2xl border border-line bg-paper px-4 text-ink placeholder:text-ink-mute transition-[border-color,box-shadow] focus:border-leaf focus:shadow-[0_0_0_4px_rgb(0_126_53/0.12)] focus-visible:outline-none aria-[invalid=true]:border-[#b3261e]";

/**
 * Enquiry form. There is no server yet, so sending opens the visitor's email app
 * with the enquiry filled in, addressed to the company email in content/site.ts.
 * To collect enquiries on a server instead, replace `send` with a POST to your API.
 */
export function EnquiryForm({
  subject,
  summary = [],
  askProduct = false,
  submitLabel = "Send enquiry",
  onCancel,
}: {
  subject: string;
  summary?: { label: string; value: string }[];
  askProduct?: boolean;
  submitLabel?: string;
  onCancel?: () => void;
}) {
  const uid = useId();
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const next: Record<string, string> = {};
    if (!get("name")) next.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(get("email"))) next.email = "Enter an email address like name@company.com.";
    if (!get("phone")) next.phone = "Enter a phone or WhatsApp number.";
    if (askProduct && !get("product")) next.product = "Choose the product you are asking about.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }
    const lines = [
      ...summary.map((s) => `${s.label}: ${s.value}`),
      summary.length ? "" : null,
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Phone / WhatsApp: ${get("phone")}`,
      get("company") ? `Company: ${get("company")}` : null,
      askProduct ? `Product: ${get("product")}` : null,
      get("quantity") ? `Quantity: ${get("quantity")}` : null,
      get("message") ? `\n${get("message")}` : null,
    ].filter((l) => l !== null);
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  };

  if (sent) {
    const wa = whatsappHref(subject);
    return (
      <div role="status" className="py-6">
        <span className="flex size-14 items-center justify-center rounded-full bg-leaf-wash"><CircleCheck aria-hidden className="size-8 text-leaf" /></span>
        <h3 className="display mt-5 text-4xl">Your email is ready to send</h3>
        <p className="mt-3 leading-relaxed text-ink-soft">
          We opened your email app with the enquiry filled in. Press send there and we will reply with pricing and next steps. If nothing opened, write to{" "}
          <a href={`mailto:${site.contact.email}`} className="font-semibold text-leaf underline underline-offset-4">
            {site.contact.email}
          </a>
          .
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {wa ? (
            <Button asChild variant="outline">
              <a href={wa} target="_blank" rel="noopener">
                Continue on WhatsApp
              </a>
            </Button>
          ) : null}
          {onCancel ? (
            <Button variant="ink" onClick={onCancel}>
              Done
            </Button>
          ) : (
            <Button variant="outline" onClick={() => setSent(false)}>
              Write another enquiry
            </Button>
          )}
        </div>
      </div>
    );
  }

  const label = "mb-1.5 block text-sm font-semibold text-ink";
  const err = (k: string) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} role="alert" className="mt-1.5 text-sm font-semibold text-[#b3261e]">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: string) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });

  return (
    <form noValidate onSubmit={send} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor={`${uid}-name`} className={label}>
          Full name <span className="text-leaf">*</span>
        </label>
        <input id={`${uid}-name`} name="name" autoComplete="name" className={field} {...a11y("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor={`${uid}-email`} className={label}>
          Email <span className="text-leaf">*</span>
        </label>
        <input id={`${uid}-email`} name="email" type="email" autoComplete="email" spellCheck={false} className={field} {...a11y("email")} />
        {err("email")}
      </div>
      <div>
        <label htmlFor={`${uid}-phone`} className={label}>
          Phone or WhatsApp <span className="text-leaf">*</span>
        </label>
        <input id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" className={field} {...a11y("phone")} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor={`${uid}-company`} className={label}>
          Company or brand
        </label>
        <input id={`${uid}-company`} name="company" autoComplete="organization" className={field} />
      </div>
      {askProduct ? (
        <div>
          <label htmlFor={`${uid}-product`} className={label}>
            Product <span className="text-leaf">*</span>
          </label>
          <select id={`${uid}-product`} name="product" defaultValue="" className={field} {...a11y("product")}>
            <option value="" disabled>
              Choose a product
            </option>
            {productInterests.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          {err("product")}
        </div>
      ) : null}
      <div className={cn(!askProduct && "sm:col-span-2")}>
        <label htmlFor={`${uid}-quantity`} className={label}>
          Estimated quantity
        </label>
        <select id={`${uid}-quantity`} name="quantity" defaultValue="" className={field}>
          <option value="">Not sure yet</option>
          {quantities.map((q) => (
            <option key={q}>{q}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${uid}-message`} className={label}>
          Sizes, specifications or delivery city
        </label>
        <textarea id={`${uid}-message`} name="message" rows={4} className={cn(field, "h-auto py-2.5")} />
      </div>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <Button type="submit" size="lg">
          {submitLabel}
        </Button>
        {onCancel ? (
          <Button type="button" variant="outline" size="lg" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
      </div>
    </form>
  );
}
