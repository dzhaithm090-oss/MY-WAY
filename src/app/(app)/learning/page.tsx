import { Suspense } from "react";
import { LearningHub } from "@/components/learning/LearningHub";

export default function LearningPage() {
  // Suspense boundary required because LearningHub reads useSearchParams
  // (URL-driven sub-navigation).
  return (
    <Suspense fallback={null}>
      <LearningHub />
    </Suspense>
  );
}
