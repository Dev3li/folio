import ProjectDetail from '@/views/project-detail/ProjectDetail';

export default async function ProjectPage({ params }) {
  const { locale, slug } = await params;
  return <ProjectDetail slug={slug} locale={locale} />;
}
