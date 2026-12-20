import { TrackView } from "@/components/german/TrackView";
import { baseBooks } from "@/lib/german/curriculum";

/** Prerender every track (book ids are static and known at build time). */
export function generateStaticParams() {
  return baseBooks().map((b) => ({ id: b.id }));
}

export default async function TrackPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <TrackView bookId={id} />;
}
