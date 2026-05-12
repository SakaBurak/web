"use client";

import { Send } from "lucide-react";
import { useTranslations } from "next-intl";
import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/Button";
import { Field, Input, Select, Textarea } from "@/components/ui/Input";
import { publicApiUrl } from "@/lib/api";

import { FormStatus } from "./FormStatus";

const demoSchema = z.object({
  company: z.string().min(2),
  contact_name: z.string().min(2),
  role: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  sector: z.string(),
  project_size: z.string(),
  interest: z.string(),
  brief: z.string().min(10),
});

type DemoValues = z.infer<typeof demoSchema>;

const SECTORS = ["defense", "finance", "government", "energy", "blockchain", "technology", "other"];
const SIZES = ["small", "medium", "large", "enterprise"];
const INTERESTS = ["blockchain", "ai", "defense", "audit", "other"];

export function DemoForm() {
  const t = useTranslations();
  const [state, setState] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DemoValues>({
    defaultValues: { sector: "defense", project_size: "medium", interest: "blockchain" },
  });

  const onSubmit = async (raw: DemoValues) => {
    const parsed = demoSchema.safeParse(raw);
    if (!parsed.success) {
      setState("error");
      return;
    }

    setState("submitting");
    try {
      const res = await fetch(publicApiUrl("api/v1/demo/"), {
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
          label={t("demo.form.company")}
          required
          error={errors.company ? t("errors.required") : undefined}
        >
          <Input {...register("company", { required: true, minLength: 2 })} autoComplete="organization" />
        </Field>
        <Field
          label={t("demo.form.contactName")}
          required
          error={errors.contact_name ? t("errors.required") : undefined}
        >
          <Input {...register("contact_name", { required: true, minLength: 2 })} autoComplete="name" />
        </Field>
        <Field label={t("demo.form.role")}>
          <Input {...register("role")} autoComplete="organization-title" />
        </Field>
        <Field
          label={t("demo.form.email")}
          required
          error={errors.email ? t("errors.invalidEmail") : undefined}
        >
          <Input {...register("email", { required: true })} type="email" autoComplete="email" />
        </Field>
        <Field label={t("demo.form.phone")}>
          <Input {...register("phone")} type="tel" autoComplete="tel" />
        </Field>
        <Field label={t("demo.form.sector")}>
          <Select {...register("sector")}>
            {SECTORS.map((s) => (
              <option key={s} value={s} className="bg-ink-100">
                {t(`demo.sector.${s}`)}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={t("demo.form.projectSize")}>
          <Select {...register("project_size")}>
            {SIZES.map((s) => (
              <option key={s} value={s} className="bg-ink-100">
                {t(`demo.size.${s}`)}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={t("demo.form.interest")}>
          <Select {...register("interest")}>
            {INTERESTS.map((s) => (
              <option key={s} value={s} className="bg-ink-100">
                {t(`demo.interest.${s}`)}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Field
        label={t("demo.form.brief")}
        required
        error={errors.brief ? t("errors.min", { min: 10 }) : undefined}
      >
        <Textarea {...register("brief", { required: true, minLength: 10 })} rows={6} />
      </Field>

      <FormStatus
        state={state}
        successMessage={t("demo.form.success")}
        errorMessage={t("errors.submit")}
      />

      <div className="flex justify-end">
        <Button variant="metal" size="lg" type="submit">
          {state === "submitting" ? t("common.submitting") : t("demo.form.submit")}
          <Send size={14} />
        </Button>
      </div>
    </form>
  );
}
