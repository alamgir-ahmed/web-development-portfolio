// Site-wide settings. Change values here, not in the pages.

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Alamgir Ahmed",
  role: "Web Developer",
  description:
    "Alamgir Ahmed is a web developer who redesigns and rebuilds websites with Next.js, TypeScript and Tailwind CSS. Each case study shows the full process, live demos, source code and real test results.",
  url: resolveSiteUrl(),
  /**
   * The public Upwork profile link. Leave it empty to hide every Upwork button.
   * Use the clean profile URL (without tracking parameters).
   */
  upworkUrl: "https://www.upwork.com/freelancers/~0100ed592adb9b6084",
  /** Public contact email, shown on the Contact page only. */
  email: "alamgirahmed.designer@gmail.com",
  githubUrl: "https://github.com/alamgir-ahmed",
  repoUrl: "https://github.com/alamgir-ahmed/web-development-portfolio",
};

export const hasUpwork = site.upworkUrl.startsWith("https://");
