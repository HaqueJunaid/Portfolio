import type { Metadata } from "next";
import WorkShowcase from "../components/WorkShowcase";

export const metadata: Metadata = {
  title: "Junaid Haque — Projects Showcase",
  description:
    "Full-stack web platforms, automated cloud infrastructure templates, and distributed observability tools by Junaid Haque.",
};

export default function WorkPage() {
  return (
    <main className="w-full flex-1">
      <WorkShowcase />
    </main>
  );
}
