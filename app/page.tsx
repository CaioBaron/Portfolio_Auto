/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/jsx-no-comment-textnodes */
import { HeroSection } from './components/pages/home/hero-section'
import { HighlightedProjects } from './components/pages/home/highlighted-projects'
import { KnownTechs } from './components/pages/home/known-techs'
import { WorkExperience } from './components/pages/home/work-experience'
import { HomePageData } from './types/page-info'
import { fetchHygraphQuery } from './utils/fetch-hygraph-query'

export const metadata = {
  title: 'Home',
}

const getPageData = async (): Promise<HomePageData | null> => {
  const query = `
    
    
    
    
    query PageInfoQuery {
      page(where: {slug: "home"}) {
        introduction {
          raw
        }
        introTechnologies {
          name
        }
        profilePicture {
          url
        }
        socials {
          url
          iconSvg
        }
        knownTechs {
          iconSvg
          name
          startDate
        }
        highlightProjects{
          slug
          thumbnail{
            url
          }
          title
          shortDescription
          technologies{
            name
          }
        }
      }
        workExperiences{
          companyLogo{
            url
          }
          role
          companyName
          companyUrl
          startDate
          endDate
          description{
            raw
          }
          technologies{
            name
          }
        }
    }
      
      
  
      
      
  
  `

  try {
    // AQUI ESTÁ A CORREÇÃO: Adicione o tipo <HomePageData>
    const data = await fetchHygraphQuery<HomePageData>(query, 10) // 1 dia
    return data
  } catch (error) {
    console.error('Erro ao buscar dados do Hygraph:', error)
    return null // Retorna null em caso de erro
  }
}

export default async function Home() {
  const data = await getPageData()

  // Verifica se os dados são nulos. Se forem, renderiza uma mensagem de erro ou uma página de fallback.
  if (!data || !data.page) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>Erro ao carregar a página inicial.</h1>
        <p>
          // eslint-disable-next-line react/no-unescaped-entities Por favor,
          verifique se a página com slug "home" existe e está publicada no
          Hygraph.
        </p>
      </div>
    )
  }

  const { page: pageData, workExperiences } = data

  return (
    <>
      <HeroSection homeInfo={pageData} />
      <KnownTechs techs={pageData.knownTechs} />
      <HighlightedProjects projects={pageData.highlightProjects} />
      <WorkExperience experiences={workExperiences} />
    </>
  )
}
