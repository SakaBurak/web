"use client";

import { Send } from "lucide-react";
import { useTranslations } from "next-intl";
import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Input";
import { publicApiUrl } from "@/lib/api";

import { FormStatus } from "./FormStatus";

const contactSchema = z.object({
  full_name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  subject: z.string().min(2),
  body: z.string().min(10),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const t = useTranslations();
  const [state, setState] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({});

  const onSubmit = async (raw: ContactValues) => {
    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      setState("error");
      return;
    }

    setState("submitting");
    try {
      const res = await fetch(publicApiUrl("api/v1/contact/"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error("Submit failed");
      reset();
      setState("success");
    } catch {
      setState("error");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label={t("contact.form.fullName")}
          required
          error={errors.full_name ? t("errors.required") : undefined}
        >
          <Input
            {...register("full_name", { required: true, minLength: 2 })}
            autoComplete="name"
          />
        </Field>
        <Field
          label={t("contact.form.email")}
          required
          error={errors.email ? t("errors.invalidEmail") : undefined}
        >
          <Input
            {...register("email", { required: true })}
            type="email"
            autoComplete="email"
          />
        </Field>
        <Field label={t("contact.form.phone")}>
          <Input {...register("phone")} type="tel" autoComplete="tel" />
        </Field>
        <Field label={t("contact.form.company")}>
          <Input {...register("company")} autoComplete="organization" />
        </Field>
      </div>
      <Field
        label={t("contact.form.subject")}
        required
        error={errors.subject ? t("errors.required") : undefined}
      >
        <Input {...register("subject", { required: true })} />
      </Field>
      <Field
        label={t("contact.form.body")}
        required
        error={errors.body ? t("errors.min", { min: 10 }) : undefined}
      >
        <Textarea {...register("body", { required: true, minLength: 10 })} rows={6} />
      </Field>

      <FormStatus
        state={state}
        successMessage={t("contact.form.success")}
        errorMessage={t("errors.submit")}
      />

      <div className="flex justify-end">
        <Button variant="metal" size="lg" type="submit">
          {state === "submitting" ? t("common.submitting") : t("contact.form.submit")}
          <Send size={14} />
        </Button>
      </div>
    </form>
  );
}
