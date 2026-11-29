import React from "react";
import { notFound } from "next/navigation";
import { ContextualLessonViewer } from "@/components/learning/ContextualLessonViewer";
import { allGeosphereLessons } from "@/lib/curriculumData";

interface LessonPageProps {
  params: {
    chapterSlug: string;
    subMaterialSlug: string;
  };
}

export default function StudentLessonPage({ params }: LessonPageProps) {
  const chapterSlug = (params.chapterSlug || "litosfer").toLowerCase().trim();
  const chapter = allGeosphereLessons[chapterSlug] || allGeosphereLessons["litosfer"];
  if (!chapter) {
    notFound();
  }

  const targetSlug = (params.subMaterialSlug || "").toLowerCase().trim();

  // 1. Direct slug match (e.g. "struktur-lapisan-bumi")
  let subMaterial = chapter.subMaterials.find((s) => s.slug.toLowerCase() === targetSlug);

  // 2. Direct ID match (e.g. "sub-1-1")
  if (!subMaterial) {
    subMaterial = chapter.subMaterials.find((s) => s.id.toLowerCase() === targetSlug);
  }

  // 3. Shortcode match (e.g. "lit-01", "lit-1", "ped-02", "atm-03", "1", "2")
  if (!subMaterial) {
    const numMatch = targetSlug.match(/\d+/);
    if (numMatch) {
      const orderNum = parseInt(numMatch[0], 10);
      subMaterial = chapter.subMaterials.find((s) => s.order === orderNum);
    }
  }

  // 4. Safe fallback: always serve the first sub-material rather than throwing 404
  if (!subMaterial && chapter.subMaterials.length > 0) {
    subMaterial = chapter.subMaterials[0];
  }

  if (!subMaterial) {
    notFound();
  }

  return <ContextualLessonViewer chapter={chapter} subMaterial={subMaterial} />;
}
