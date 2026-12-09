import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ZunoFeature from "@/components/ZunoFeature";

export const metadata: Metadata = {
  title: "Projects",
  description: "Small useful products and personal software projects by Gaurav Goyal.",
};

export default function ProjectsPage() {
  return (
    <div className="site-shell pb-20">
      <PageHeader
        eyebrow="The workshop"
        title="Things I've built."
        description="A place for small useful products, hands-on experiments, and the thinking behind them. Starting with a tool for my own everyday life."
      />
      <ZunoFeature />
    </div>
  );
}
