import { apiFetch, type ApiPaginated, safeFetch } from "@/lib/api";
import type { BlogPost, Job, Service, Solution, TeamMember } from "@/lib/types";
import type { Locale } from "@/i18n/config";

export async function getSolutions(locale: Locale): Promise<Solution[]> {
  return safeFetch(async () => {
    const data = await apiFetch<ApiPaginated<Solution>>("api/v1/solutions/", { locale });
    return data.results;
  }, []);
}

export async function getSolution(locale: Locale, slug: string): Promise<Solution | null> {
  return safeFetch(
    () => apiFetch<Solution>(`api/v1/solutions/${slug}/`, { locale }),
    null,
  );
}

export async function getServices(locale: Locale): Promise<Service[]> {
  return safeFetch(async () => {
    const data = await apiFetch<ApiPaginated<Service>>("api/v1/services/", { locale });
    return data.results;
  }, []);
}

export async function getTeam(locale: Locale): Promise<TeamMember[]> {
  return safeFetch(async () => {
    const data = await apiFetch<TeamMember[] | ApiPaginated<TeamMember>>("api/v1/team/", {
      locale,
    });
    return Array.isArray(data) ? data : data.results;
  }, []);
}

export async function getPosts(locale: Locale, limit?: number): Promise<BlogPost[]> {
  return safeFetch(async () => {
    const data = await apiFetch<ApiPaginated<BlogPost>>("api/v1/blog/", { locale });
    return limit ? data.results.slice(0, limit) : data.results;
  }, []);
}

export async function getPost(locale: Locale, slug: string): Promise<BlogPost | null> {
  return safeFetch(
    () => apiFetch<BlogPost>(`api/v1/blog/${slug}/`, { locale }),
    null,
  );
}

export async function getJobs(locale: Locale): Promise<Job[]> {
  return safeFetch(async () => {
    const data = await apiFetch<ApiPaginated<Job>>("api/v1/careers/", { locale });
    return data.results;
  }, []);
}

export async function getJob(locale: Locale, slug: string): Promise<Job | null> {
  return safeFetch(
    () => apiFetch<Job>(`api/v1/careers/${slug}/`, { locale }),
    null,
  );
}
