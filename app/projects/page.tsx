import { PageIntroduction } from '../components/pages/projects/page-introduction'
import { ProjectsList } from '../components/pages/projects/projects-list'
import { ProjectsPageData } from '../types/page-info'
import { fetchHygraphQuery } from '../utils/fetch-hygraph-query'

export const metadata = {
  title: 'Projetos',
}

const getPageData = async (): Promise<ProjectsPageData | null> => {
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
    const data = await fetchHygraphQuery(query, 10) // 1 day
    return data
  } catch (error) {
    console.error('Erro ao buscar projetos do Hygraph:', error)
    return null // Retorna null em caso de erro
  }
}

export default async function Projects() {
  const data = await getPageData()

  // Verificação de segurança:
  // Se não houver dados ou se a propriedade 'projects' for nula,
  // retorna uma mensagem de erro ou uma lista vazia.
  if (!data || !data.projects) {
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

  const { projects } = data

  return (
    <>
      <PageIntroduction />
      <ProjectsList projects={projects} />
    </>
  )
}
