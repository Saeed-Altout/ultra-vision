"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { SendIcon, CheckCircle2Icon } from "lucide-react";

import { contactSchema, type ContactInput } from "@/lib/validations";
import { submitContact } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input, Textarea, NativeSelect } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export function ContactForm() {
  const t = useTranslations("Forms");
  const [sent, setSent] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "sales",
      message: "",
      consent: undefined as unknown as true,
      website: "",
    },
  });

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
      return t(`errors.${code}`);
    }
    return t("errors.required");
  };

  async function onSubmit(values: ContactInput) {
    const res = await submitContact(values);
    if (res.ok) {
      setSent(true);
      reset();
      toast.success(t("toast.success"), { description: t("toast.successDesc") });
    } else {
      toast.error(t("toast.error"), { description: t("toast.errorDesc") });
    }
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border bg-card p-10 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-accent/15 dark:text-accent">
          <CheckCircle2Icon className="size-8" />
        </div>
        <h3 className="font-display text-xl font-bold">{t("toast.success")}</h3>
        <p className="max-w-sm text-sm text-muted-foreground">{t("toast.successDesc")}</p>
        <Button variant="outline" onClick={() => setSent(false)}>
          {t("send")}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-2xl border bg-card/80 p-6 backdrop-blur sm:p-8 dark:bg-white/[0.03]"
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="c-name">{t("name")}</Label>
          <Input
            id="c-name"
            placeholder={t("namePh")}
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          {errors.name && <p className="text-xs text-destructive">{errMsg(errors.name.message)}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="c-phone">{t("phone")}</Label>
          <Input
            id="c-phone"
            type="tel"
            dir="ltr"
            placeholder={t("phonePh")}
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-xs text-destructive">{errMsg(errors.phone.message)}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="c-email">{t("email")}</Label>
          <Input
            id="c-email"
            type="email"
            dir="ltr"
            placeholder={t("emailPh")}
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-destructive">{errMsg(errors.email.message)}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="c-subject">{t("subject")}</Label>
          <NativeSelect id="c-subject" aria-invalid={!!errors.subject} {...register("subject")}>
            <option value="sales">{t("subjects.sales")}</option>
            <option value="service">{t("subjects.service")}</option>
            <option value="training">{t("subjects.training")}</option>
            <option value="other">{t("subjects.other")}</option>
          </NativeSelect>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="c-message">{t("message")}</Label>
        <Textarea
          id="c-message"
          placeholder={t("messagePh")}
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message && (
          <p className="text-xs text-destructive">{errMsg(errors.message.message)}</p>
        )}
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
              <span>{t("consent")}</span>
            </label>
          )}
        />
        {errors.consent && (
          <p className="text-xs text-destructive">{errMsg(errors.consent.message)}</p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        variant="gradient"
        disabled={isSubmitting}
        className="w-full sm:w-auto"
      >
        <SendIcon className="rtl-flip size-4" />
        {isSubmitting ? t("sending") : t("send")}
      </Button>
    </form>
  );
}
