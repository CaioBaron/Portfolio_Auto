import { ProjectDetails } from '@/app/components/pages/project/project-details'
import { ProjectSections } from '@/app/components/pages/project/project-sections'
import { ProjectPageData, ProjectsPageStaticData } from '@/app/types/page-info'
import { fetchHygraphQuery } from '@/app/utils/fetch-hygraph-query'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'

type ProjectProps = {
  params: {
    slug: string
  }
}

// A função agora retorna um objeto 'ProjectPageData'
const getProjectDetails = async (
  slug: string,
): Promise<ProjectPageData | null> => {
  const query = `
    query ProjectQuery {
      project(where: {slug: "${slug}"}) {
        pageThumbnail {
          url
        }
        thumbnail {
          url
        }
        sections {
          title
          image {
            url
          }
        }
        title
        shortDescription
        description {
          raw
          text
        }
        technologies {
          name
        }
        liveProjectUrl
        githubUrl
      }
    }
  `

  // Use a tipagem genérica para o retorno completo da query.
  // data.project será do tipo ProjectPageData.
  const data = await fetchHygraphQuery<{ project: ProjectPageData }>(query, 10)

  return data?.project || null
}

export default async function Project({ params: { slug } }: ProjectProps) {
  const project = await getProjectDetails(slug)

  if (!project) {
    return notFound()
  }

  return (
    <>
      <ProjectDetails project={project} />
      <ProjectSections sections={project.sections} />
    </>
  )
}

export async function generateStaticParams() {
  const query = `
    query ProjectsSlugsQuery() {
      projects(first: 100) {
        slug
      }
    }
  `

  const data = await fetchHygraphQuery<ProjectsPageStaticData>(query)

  if (!data || !data.projects) {
    return []
  }

  const { projects } = data

  return projects
}

export async function generateMetadata({
  params: { slug },
}: ProjectProps): Promise<Metadata> {
  const project = await getProjectDetails(slug)

  if (!project) {
    return {
      title: 'Projeto Não Encontrado',
      description: 'O projeto solicitado não foi encontrado.',
    }
  }

  return {
    title: project.title,
    description: project.description?.text || 'Descrição não disponível',
    openGraph: {
      images: [
        {
          url: project.thumbnail?.url || '',
          width: 1200,
          height: 630,
        },
      ],
    },
  }
}
