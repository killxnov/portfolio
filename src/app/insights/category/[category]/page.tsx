import { notFound } from "next/navigation";
import { articles, categorySlug, InsightsPage } from "@/components/insights";
export function generateStaticParams() {
  return [...new Set(articles.map((a) => categorySlug(a.category)))].map(
    (category) => ({ category }),
  );
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  return {
    title:
      articles.find((a) => categorySlug(a.category) === category)?.category ||
      "Categoria não encontrada",
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!articles.some((a) => categorySlug(a.category) === category)) notFound();
  return <InsightsPage category={category} />;
}
