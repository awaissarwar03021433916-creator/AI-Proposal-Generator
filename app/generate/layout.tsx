import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Generate a Proposal",
  description:
    "Enter your project details and instantly generate a structured, client-ready business proposal — features, timeline, deliverables, and transparent pricing.",
  alternates: { canonical: "/generate" },
  openGraph: {
    title: "Generate a Proposal | Zyverra Labs",
    description:
      "Enter your project details and instantly generate a structured, client-ready business proposal with AI.",
    url: "/generate",
  },
};

export default function GenerateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
