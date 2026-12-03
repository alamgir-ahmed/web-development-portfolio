import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PerformanceCaseStudy } from "@/components/case-study/PerformanceCaseStudy";
import { ProductCaseStudy } from "@/components/case-study/ProductCaseStudy";
import { RedesignCaseStudy } from "@/components/case-study/RedesignCaseStudy";
import { getProject, publishedProjects, projectPath } from "@/lib/projects";
import { coverShot, isPerformance, isProduct } from "@/lib/types";
import { variants } from "@/lib/image";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  if (isPerformance(p)) {
    const og = variants(coverShot(p).asset).at(-1)!;
    return {
      title: `${p.title}`,
      description: `${p.summary} PageSpeed before and after, live site and code.`,
      alternates: { canonical: projectPath(p) },
      openGraph: { images: [{ url: og.src, width: og.width, height: og.height, alt: coverShot(p).alt }] },
    };
  }
  if (!isProduct(p)) {
    // Redesign case studies keep their original metadata.
    return {
      title: `${p.title}: ${p.kind}`,
      description: `${p.summary} Live demos, code and PageSpeed results.`,
      alternates: { canonical: projectPath(p) },
    };
  }
  const og = variants(coverShot(p).asset).at(-1)!;
  return {
    title: `${p.title}: ${p.kind}`,
    description: `${p.summary} Live app, source code and test results.`,
    alternates: { canonical: projectPath(p) },
    openGraph: { images: [{ url: og.src, width: og.width, height: og.height, alt: coverShot(p).alt }] },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const others = publishedProjects.filter((o) => o.slug !== p.slug).slice(0, 2);
  if (isPerformance(p)) return <PerformanceCaseStudy p={p} others={others} />;
  return isProduct(p) ? <ProductCaseStudy p={p} others={others} /> : <RedesignCaseStudy p={p} others={others} />;
}
