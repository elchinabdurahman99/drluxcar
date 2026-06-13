import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import BlogGrid from "@/components/sections/BlogGrid";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Blog | DRLUXCAR",
  description: "Travel tips, wine country guides and corporate transportation insights from DRLUXCAR.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title="Stories From The Road"
        description="Travel tips, local guides and insights from over a decade of chauffeured Bay Area transportation."
      />
      <BlogGrid />
      <CTA />
    </>
  );
}
