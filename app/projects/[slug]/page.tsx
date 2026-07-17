import { ProjectDetails } from "@/app/components/pages/project/project-details";
import { ProjectSections } from "@/app/components/pages/project/project-sections";
import { Projects, ProjectsPageStaticData } from "@/app/types/page-info";
import { fetchHygraphQuery } from "@/app/utils/fetch-hygraph-query";
import { Metadata } from "next";
import { notFound } from "next/navigation";

type ProjectProps = {
  params: {
    slug: string;
  };
};

const getProjectDetails = async (slug: string): Promise<Projects | null> => {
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
  `;

  try {
    const data = await fetchHygraphQuery<{ project: Projects }>(query, 10);
    return data?.project || null;
  } catch (error) {
    console.error(`Erro ao buscar projeto ${slug}:`, error);
    return null;
  }
};

export default async function ProjectPage({ params: { slug } }: ProjectProps) {
  const project = await getProjectDetails(slug);

  if (!project) {
    return notFound();
  }

  return (
    <>
      <ProjectDetails project={project} />
      <ProjectSections sections={project.sections} />
    </>
  );
}

export async function generateStaticParams() {
  const query = `
    query ProjectsSlugsQuery() {
      projects(first: 100) {
        slug
      }
    }
  `;

  try {
    const data = await fetchHygraphQuery<ProjectsPageStaticData>(query);
    if (!data || !data.projects) {
      return [];
    }
    return data.projects;
  } catch (error) {
    console.error("Erro ao buscar slugs para geração estática:", error);
    return [];
  }
}

export async function generateMetadata({
  params: { slug },
}: ProjectProps): Promise<Metadata> {
  const project = await getProjectDetails(slug);

  if (!project) {
    return {
      title: "Projeto Não Encontrado",
      description: "O projeto solicitado não foi encontrado.",
    };
  }

  return {
    title: project.title,
    description: project.description?.text || "Descrição não disponível",
    openGraph: {
      images: [
        {
          url: project.thumbnail?.url || "",
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}
