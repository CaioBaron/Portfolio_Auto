import type { RichTextContent } from "@graphcms/rich-text-types";

export type KnownTech = {
  iconSvg: string;
  name: string;
  startDate: Date;
};

export type Technology = {
  name: string;
};

export type ProjectSection = {
  title: string;
  image: {
    url: string;
  };
};

export type Projects = {
  slug: string;
  thumbnail: {
    url: string;
  };
  title: string;
  shortDescription: string;
  technologies: Technology[];
  pageThumbnail: {
    url: string;
  };
  sections: ProjectSection[];
  description: {
    raw: RichTextContent;
    text: string;
  };
  liveProjectUrl?: string;
  githubUrl?: string;
};

export type WorkExperience = {
  companyLogo: {
    url: string;
  };
  role: string;
  companyName: string;
  companyUrl: string;
  startDate: Date;
  endDate: Date;
  description: {
    raw: RichTextContent;
  };
  technologies: Technology[];
};

export type Social = {
  url: string;
  iconSvg: string;
};

export type HomePageInfo = {
  introduction: {
    raw: RichTextContent;
  };
  introTechnologies: KnownTech[];
  profilePicture: {
    url: string;
  };
  socials: Social[];
  knownTechs: KnownTech[];
  highlightProjects: Projects[];
};

export type PageInfo = {
  introduction: {
    raw: RichTextContent;
  };
  introTechnologies: KnownTech[];
  profilePicture: {
    url: string;
  };
  socials: Social[];
  knownTechs: KnownTech[];
  highlightProjects: Projects[];
};

export type HomePageData = {
  page: PageInfo;
  workExperiences: WorkExperience[];
};

export type ProjectPageData = {
  project: Projects;
};

export type ProjectsPageStaticData = {
  projects: {
    slug: string;
  }[];
};
