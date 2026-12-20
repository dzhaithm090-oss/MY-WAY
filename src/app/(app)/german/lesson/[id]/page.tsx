import { LessonView } from "@/components/german/LessonView";
import { listAllLessonIds } from "@/lib/german/content";

/** Prerender every lesson (content is static and known at build time). */
export function generateStaticParams() {
  return listAllLessonIds().map((id) => ({ id }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <LessonView lessonId={id} />;
}
