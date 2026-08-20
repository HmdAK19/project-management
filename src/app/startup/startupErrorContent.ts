import type { Language } from "@shared/types";

export interface StartupErrorContent {
  eyebrow: string;
  title: string;
  description: string;
  retry: string;
}

export const STARTUP_ERROR_CONTENT: Record<
  Language,
  StartupErrorContent
> = {
  fa: {
    eyebrow: "خطای موقت",
    title: "راه‌اندازی برنامه انجام نشد",
    description:
      "در حال حاضر امکان اجرای برنامه وجود ندارد. لطفاً کمی بعد دوباره تلاش کنید.",
    retry: "تلاش مجدد",
  },
  en: {
    eyebrow: "Temporary error",
    title: "The application could not start",
    description:
      "The application is currently unavailable. Please wait a moment and try again.",
    retry: "Try again",
  },
};
