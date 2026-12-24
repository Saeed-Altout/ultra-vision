"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowLeftIcon, ArrowRightIcon, CheckCircle2Icon, CheckIcon, SendIcon } from "lucide-react";

import {
  demoSchema,
  orgTypes,
  requestTypes,
  specialties,
  timelines,
  type DemoInput,
} from "@/lib/validations";
import { products } from "@/data/products";
import { submitDemo } from "@/app/actions";
import { useQuoteStore } from "@/stores/quote-store";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, Textarea, NativeSelect } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

const stepFields: (keyof DemoInput)[][] = [
  ["organization", "orgType", "city"],
  ["specialty", "requestType", "timeline", "products"],
  ["name", "email", "phone", "consent"],
];

export function DemoForm() {
  const t = useTranslations("Demo");
  const tForms = useTranslations("Forms");
  const steps = t.raw("steps") as string[];
  const { items: quoteItems, clear: clearQuote } = useQuoteStore();

  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);

  const {
    register,
    control,
    trigger,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DemoInput>({
    resolver: zodResolver(demoSchema),
    defaultValues: {
      organization: "",
      orgType: "clinic",
      city: "",
      specialty: "obgyn",
      requestType: "both",
      timeline: "quarter",
      products: [],
      message: "",
      name: "",
      email: "",
      phone: "",
      consent: undefined as unknown as true,
      website: "",
    },
  });

  // Sync persisted quote store items into form on mount
  useEffect(() => {
    if (quoteItems.length > 0) {
      setValue("products", quoteItems);
    }
  }, [quoteItems, setValue]);

  const selectedProducts = useWatch({ control, name: "products" }) ?? [];

  function toggleProduct(slug: string) {
    const next = selectedProducts.includes(slug)
      ? selectedProducts.filter((s) => s !== slug)
      : [...selectedProducts, slug];
    setValue("products", next);
  }

  const errMsg = (code?: string) => {
    if (!code) return null;
    if (
      code === "name" ||
      code === "email" ||
      code === "phone" ||
      code === "message" ||
      code === "required" ||
      code === "consent"
    ) {
      return tForms(`errors.${code}`);
    }
    return tForms("errors.required");
  };

  async function nextStep() {
    const valid = await trigger(stepFields[step]);
    if (valid) setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  async function onSubmit(values: DemoInput) {
    const res = await submitDemo(values);
    if (res.ok) {
      setSent(true);
      clearQuote();
      reset();
      toast.success(tForms("toast.success"), { description: tForms("toast.successDesc") });
    } else {
      toast.error(tForms("toast.error"), { description: tForms("toast.errorDesc") });
    }
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border bg-card p-10 text-center sm:p-14">
        <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-accent/15 dark:text-accent">
          <CheckCircle2Icon className="size-9" />
        </div>
        <h2 className="font-display text-2xl font-bold">{t("successTitle")}</h2>
        <p className="max-w-md text-sm text-muted-foreground sm:text-base">{t("successBody")}</p>
        <Button
          variant="outline"
          onClick={() => {
            setSent(false);
            setStep(0);
          }}
        >
          {t("another")}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-8 rounded-3xl border bg-card/85 p-6 backdrop-blur sm:p-10 dark:bg-white/[0.03]"
    >
      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
        {...register("website")}
      />

      {/* Stepper */}
      <ol className="grid grid-cols-3 gap-2">
        {steps.map((label, idx) => {
          const active = idx === step;
          const done = idx < step;
          return (
            <li
              key={label}
              className={cn(
                "flex items-center gap-2.5 rounded-xl border p-3 text-xs font-semibold transition-all sm:text-sm",
                active &&
                  "border-primary bg-primary/10 text-primary dark:border-accent dark:bg-accent/15 dark:text-accent",
                done && "border-primary/30 bg-secondary text-foreground",
                !active && !done && "text-muted-foreground",
              )}
            >
              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                  active &&
                    "bg-primary text-primary-foreground dark:bg-accent dark:text-accent-foreground",
                  done && "bg-primary text-primary-foreground",
                  !active && !done && "bg-muted text-muted-foreground",
                )}
              >
                {done ? <CheckIcon className="size-3.5" /> : idx + 1}
              </span>
              <span className="truncate">{label}</span>
            </li>
          );
        })}
      </ol>

      {/* Step 1: Facility */}
      {step === 0 && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="d-org">{tForms("organization")}</Label>
            <Input
              id="d-org"
              placeholder={tForms("organizationPh")}
              aria-invalid={!!errors.organization}
              {...register("organization")}
            />
            {errors.organization && (
              <p className="text-xs text-destructive">{errMsg(errors.organization.message)}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="d-orgType">{tForms("orgType")}</Label>
            <NativeSelect id="d-orgType" {...register("orgType")}>
              {orgTypes.map((o) => (
                <option key={o} value={o}>
                  {tForms(`orgTypes.${o}`)}
                </option>
              ))}
            </NativeSelect>
          </div>

          <div className="space-y-2">
            <Label htmlFor="d-city">{tForms("city")}</Label>
            <Input
              id="d-city"
              placeholder={tForms("cityPh")}
              aria-invalid={!!errors.city}
              {...register("city")}
            />
            {errors.city && (
              <p className="text-xs text-destructive">{errMsg(errors.city.message)}</p>
            )}
          </div>
        </div>
      )}

      {/* Step 2: Needs & Products */}
      {step === 1 && (
        <div className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="d-spec">{tForms("specialty")}</Label>
              <NativeSelect id="d-spec" {...register("specialty")}>
                {specialties.map((s) => (
                  <option key={s} value={s}>
                    {tForms(`specialties.${s}`)}
                  </option>
                ))}
              </NativeSelect>
            </div>

            <div className="space-y-2">
              <Label htmlFor="d-req">{tForms("requestType")}</Label>
              <NativeSelect id="d-req" {...register("requestType")}>
                {requestTypes.map((r) => (
                  <option key={r} value={r}>
                    {tForms(`requestTypes.${r}`)}
                  </option>
                ))}
              </NativeSelect>
            </div>

            <div className="space-y-2">
              <Label htmlFor="d-time">{tForms("timeline")}</Label>
              <NativeSelect id="d-time" {...register("timeline")}>
                {timelines.map((tl) => (
                  <option key={tl} value={tl}>
                    {tForms(`timelines.${tl}`)}
                  </option>
                ))}
              </NativeSelect>
            </div>
          </div>

          <div className="space-y-2.5">
            <Label>{tForms("products")}</Label>
            <div className="flex flex-wrap gap-2">
              {products.map((p) => {
                const picked = selectedProducts.includes(p.slug);
                return (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => toggleProduct(p.slug)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all",
                      picked
                        ? "border-primary bg-primary text-primary-foreground shadow-sm dark:border-accent dark:bg-accent dark:text-accent-foreground"
                        : "border-border bg-background hover:border-primary/40",
                    )}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="d-msg">{tForms("message")}</Label>
            <Textarea id="d-msg" placeholder={tForms("messagePh")} {...register("message")} />
          </div>
        </div>
      )}

      {/* Step 3: Contact */}
      {step === 2 && (
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="d-name">{tForms("name")}</Label>
              <Input
                id="d-name"
                placeholder={tForms("namePh")}
                aria-invalid={!!errors.name}
                {...register("name")}
              />
              {errors.name && (
                <p className="text-xs text-destructive">{errMsg(errors.name.message)}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="d-phone">{tForms("phone")}</Label>
              <Input
                id="d-phone"
                type="tel"
                dir="ltr"
                placeholder={tForms("phonePh")}
                aria-invalid={!!errors.phone}
                {...register("phone")}
              />
              {errors.phone && (
                <p className="text-xs text-destructive">{errMsg(errors.phone.message)}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="d-email">{tForms("email")}</Label>
              <Input
                id="d-email"
                type="email"
                dir="ltr"
                placeholder={tForms("emailPh")}
                aria-invalid={!!errors.email}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errMsg(errors.email.message)}</p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <Controller
              control={control}
              name="consent"
              render={({ field }) => (
                <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted-foreground">
                  <Checkbox
                    checked={field.value === true}
                    onCheckedChange={(v) => field.onChange(v === true)}
                    aria-invalid={!!errors.consent}
                  />
                  <span>{tForms("consent")}</span>
                </label>
              )}
            />
            {errors.consent && (
              <p className="text-xs text-destructive">{errMsg(errors.consent.message)}</p>
            )}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between gap-3 border-t pt-6">
        {step > 0 ? (
          <Button type="button" variant="outline" onClick={() => setStep((s) => s - 1)}>
            <ArrowLeftIcon className="rtl-flip size-4" />
            {t("back")}
          </Button>
        ) : (
          <span />
        )}

        {step < steps.length - 1 ? (
          <Button type="button" variant="gradient" onClick={nextStep}>
            {t("next")}
            <ArrowRightIcon className="rtl-flip size-4" />
          </Button>
        ) : (
          <Button type="submit" size="lg" variant="gradient" disabled={isSubmitting}>
            <SendIcon className="rtl-flip size-4" />
            {isSubmitting ? tForms("sending") : t("submit")}
          </Button>
        )}
      </div>
    </form>
  );
}
