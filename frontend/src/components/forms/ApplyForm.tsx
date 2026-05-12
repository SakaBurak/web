"use client";

import { Send } from "lucide-react";
import { useTranslations } from "next-intl";
import * as React from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Input";
import { publicApiUrl } from "@/lib/api";

import { FormStatus } from "./FormStatus";

interface FormValues {
  full_name: string;
  email: string;
  phone?: string;
  linkedin?: string;
  cover_letter?: string;
  cv_file: FileList;
}

interface Props {
  slug: string;
}

export function ApplyForm({ slug }: Props) {
  const t = useTranslations();
  const [state, setState] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    setState("submitting");
    try {
      const formData = new FormData();
      formData.append("full_name", data.full_name);
      formData.append("email", data.email);
      if (data.phone) formData.append("phone", data.phone);
      if (data.linkedin) formData.append("linkedin", data.linkedin);
      if (data.cover_letter) formData.append("cover_letter", data.cover_letter);
      if (data.cv_file?.[0]) formData.append("cv_file", data.cv_file[0]);

      const res = await fetch(publicApiUrl(`api/v1/careers/${slug}/apply/`), {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Submit failed");
      reset();
      setState("success");
    } catch {
      setState("error");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4" noValidate>
      <Field
        label={t("careers.form.fullName")}
        required
        error={errors.full_name ? t("errors.required") : undefined}
      >
        <Input {...register("full_name", { required: true })} autoComplete="name" />
      </Field>
      <Field
        label={t("careers.form.email")}
        required
        error={errors.email ? t("errors.invalidEmail") : undefined}
      >
        <Input {...register("email", { required: true })} type="email" autoComplete="email" />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("careers.form.phone")}>
          <Input {...register("phone")} type="tel" autoComplete="tel" />
        </Field>
        <Field label={t("careers.form.linkedin")}>
          <Input {...register("linkedin")} placeholder="https://linkedin.com/in/..." />
        </Field>
      </div>
      <Field
        label={t("careers.form.cv")}
        required
        error={errors.cv_file ? t("errors.required") : undefined}
      >
        <Input
          type="file"
          accept=".pdf,.doc,.docx"
          {...register("cv_file", { required: true })}
          className="file:mr-4 file:rounded-md file:border-0 file:bg-white file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-black hover:file:bg-silver-100"
        />
      </Field>
      <Field label={t("careers.form.coverLetter")}>
        <Textarea {...register("cover_letter")} rows={4} />
      </Field>

      <FormStatus
        state={state}
        successMessage={t("careers.form.success")}
        errorMessage={t("errors.submit")}
      />

      <Button variant="metal" size="md" type="submit" className="w-full">
        {state === "submitting" ? t("common.submitting") : t("careers.form.submit")}
        <Send size={14} />
      </Button>
    </form>
  );
}
