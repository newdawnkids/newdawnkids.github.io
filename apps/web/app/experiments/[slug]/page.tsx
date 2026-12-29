import Detail from "../../Detail";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <Detail slug={`experiments/${slug}`} back="/experiments" />;
}
