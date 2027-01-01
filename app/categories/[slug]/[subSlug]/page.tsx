import { redirect } from "next/navigation";

export default async function InnerCategoryRedirectPage({
  params,
}: {
  params: Promise<{ slug: string; subSlug: string }>;
}) {
  const { slug, subSlug } = await params;
  redirect(`/services/${slug}/${subSlug}`);
}
