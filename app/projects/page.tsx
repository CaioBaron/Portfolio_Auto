import { PageIntroduction } from '../components/pages/projects/page-introduction'
import { ProjectsList } from '../components/pages/projects/projects-list'
import { ProjectPageData } from '../types/page-info'
import { fetchHygraphQuery } from '../utils/fetch-hygraph-query'

export const metadata = {
  title: 'Projetos',
}

const getPageData = async (): Promise<ProjectPageData | null> => {
  const query = `
    query ProjectsQuery {
      projects {
        shortDescription
        slug
        title
        thumbnail {
          url
        }
        technologies {
          name
        }
      }
    }
  `

  try {
    // CORRECTION: Add the generic type <ProjectPageData>
    const data = await fetchHygraphQuery<ProjectPageData>(query, 10) // 1 day
    return data
  } catch (error) {
    console.error('Erro ao buscar projetos do Hygraph:', error)
    return null // Retorna null em caso de erro
  }
}

export default async function Projects() {
  const data = await getPageData()

  // Verificação de segurança:
  if (!data || !data.project) {
    return (
      <>
        <PageIntroduction />
        <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
          <p>
            Nenhum projeto encontrado. Por favor, crie e publique projetos no
            Hygraph.
          </p>
        </div>
      </>
    )
  }

  const { project } = data

  return (
    <>
      <PageIntroduction />
      <ProjectsList projects={[project]} />
    </>
  )
}
