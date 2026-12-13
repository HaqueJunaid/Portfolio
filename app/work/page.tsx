import type { Metadata } from "next";
import WorkShowcase from "../components/WorkShowcase";
import { WORK_PAGE_DESCRIPTION, WORK_PAGE_TITLE } from "../constants";

export const metadata: Metadata = {
  title: WORK_PAGE_TITLE,
  description: WORK_PAGE_DESCRIPTION,
  openGraph: {
    type: "website",
    url: "/work",
    title: WORK_PAGE_TITLE,
    description: WORK_PAGE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: WORK_PAGE_TITLE,
    description: WORK_PAGE_DESCRIPTION,
  },
};

export default function WorkPage() {
  return (
    <main className="w-full flex-1">
      <WorkShowcase />
    </main>
  );
}
