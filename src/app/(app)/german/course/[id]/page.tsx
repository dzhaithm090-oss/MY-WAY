import { CurriculumLessonView } from "@/components/german/CurriculumLessonView";
import { lessonContentIds } from "@/lib/german/lessonContent";

/** Prerender the authored curriculum lessons (ids known at build time). */
export function generateStaticParams() {
  return lessonContentIds().map((id) => ({ id }));
}

export default async function CourseLessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <CurriculumLessonView lessonId={id} />;
}
