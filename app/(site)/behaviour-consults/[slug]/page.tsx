import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/service-page";
import { behaviour } from "@/content/services";
import { meta } from "@/lib/seo";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => behaviour.map(({ slug }) => ({ slug }));
const find = async (p: P["params"]) => { const { slug } = await p; return behaviour.find((s) => s.slug === slug); };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = await find(params);
  return s ? meta({ title: s.metaTitle, description: s.meta, path: s.path }) : {};
}
export default async function Page({ params }: P) {
  const s = await find(params);
  if (!s) notFound();
  return <ServicePage s={s} />;
}
