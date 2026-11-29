import { redirect } from "next/navigation";

interface ChapterLearnPageProps {
  params: {
    chapterSlug: string;
  };
}

export default function ChapterLearnIndexPage({ params }: ChapterLearnPageProps) {
  const chapterSlug = (params.chapterSlug || "litosfer").toLowerCase().trim();
  redirect(`/learn/${chapterSlug}/1`);
}

