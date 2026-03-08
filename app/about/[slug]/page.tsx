import { notFound } from "next/navigation";
import { teamData } from "@/data";
import TeamDetailClient from "./TeamDetailClient";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return teamData.map((member) => ({
    slug: member.slug,
  }));
}

export default async function TeamDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const member = teamData.find((item) => item.slug === slug);

  if (!member) {
    notFound();
  }

  return <TeamDetailClient member={member} />;
}