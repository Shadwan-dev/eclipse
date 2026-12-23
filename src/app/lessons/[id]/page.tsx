import { LessonDetailPage } from '@/components/lessons/LessonDetailPage';
import { lessons } from '@/data/lessons';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams() {
  return lessons.map((lesson) => ({ id: lesson.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const lesson = lessons.find((item) => item.id === id);
  return {
    title: lesson ? `${lesson.title} | Eclipse` : 'Lección no encontrada | Eclipse',
    description: lesson?.description,
  };
}

export default async function LessonDetailRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lesson = lessons.find((item) => item.id === id);

  if (!lesson) {
    notFound();
  }

  return <LessonDetailPage lesson={lesson} />;
}
