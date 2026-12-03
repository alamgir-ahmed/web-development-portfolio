import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { WorkGallery, WorkGrid } from "@/components/WorkGallery";
import { categories, publishedProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description: `Websites and web apps by ${site.name}, each with live demos, public source code and a written case study with real test results.`,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const count = publishedProjects.length;
  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="Projects and case studies"
        intro="Each project includes live demos, public source code and a case study that explains the problems, the decisions and the test results."
      >
        <p className="mt-6 font-mono text-sm text-muted">
          {count} {count === 1 ? "case study" : "case studies"} published
        </p>
      </PageHeader>

      <section aria-label="All projects" className="container-page py-14 md:py-20">
        {/* useSearchParams in the gallery needs a Suspense boundary for static rendering. */}
        <Suspense fallback={<WorkGrid projects={publishedProjects} />}>
          <WorkGallery projects={publishedProjects} categories={categories} />
        </Suspense>
      </section>
    </>
  );
}
