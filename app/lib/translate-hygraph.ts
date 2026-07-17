"use client";

const dictionary: Record<string, string> = {
  // Roles
  "Desenvolvedor Front-end": "Front-end Developer",
  "Desenvolvedor Full Stack": "Full Stack Developer",
  "Desenvolvedor Fullstack": "Full Stack Developer",
  "Desenvolvedor Back-end": "Back-end Developer",
  "Desenvolvedor Mobile": "Mobile Developer",
  "Desenvolvedor de Software": "Software Developer",
  "Engenheiro de Software": "Software Engineer",
  Estagiário: "Intern",

  // Project sections
  Introdução: "Introduction",
  Funcionalidades: "Features",
  Tecnologias: "Technologies",
  Arquitetura: "Architecture",
  Demonstração: "Demonstration",
  Conclusão: "Conclusion",
};

const replacements: [RegExp, string][] = [
  [/Desenvolvimento de/gi, "Development of"],
  [/Desenvolvimento/gi, "Development"],
  [/Criação de/gi, "Creation of"],
  [/Manutenção e evolução/gi, "Maintenance and evolution"],
  [/Manutenção de/gi, "Maintenance of"],
  [/Responsável por/gi, "Responsible for"],
  [/Responsável pela/gi, "Responsible for the"],
  [/Responsável pelo/gi, "Responsible for the"],
  [/Atuação na/gi, "Working on the"],
  [/Atuação no/gi, "Working on the"],
  [/Trabalho em equipe/gi, "Teamwork"],
  [/utilizando/gi, "using"],
  [/através de/gi, "through"],
  [/aplicações web/gi, "web applications"],
  [/aplicação web/gi, "web application"],
  [/sistemas/gi, "systems"],
  [/sistema/gi, "system"],
  [/soluções/gi, "solutions"],
  [/plataforma/gi, "platform"],
  [/usuários/gi, "users"],
  [/ferramentas/gi, "tools"],
  [/gerenciamento/gi, "management"],
  [/desempenho/gi, "performance"],
  [/alta performance/gi, "high performance"],
  [/funcionalidades/gi, "features"],
  [/banco de dados/gi, "database"],
  [/ambiente de produção/gi, "production environment"],
  [/melhoria contínua/gi, "continuous improvement"],
  [/experiência do usuário/gi, "user experience"],
  [/estilização/gi, "styling"],
  [/consumo de APIs/gi, "API consumption"],
  [/com foco em/gi, "focused on"],
  [/Projeto focado em/gi, "Project focused on"],
  [/Projeto pessoal/gi, "Personal project"],
  [/Projeto desenvolvido/gi, "Project developed"],
  [/Aplicativo para/gi, "Application for"],
  [/Sistema para/gi, "System for"],
  [/com interface/gi, "with interface"],
  [/desenvolvido com/gi, "built with"],
  [/criado com/gi, "created with"],
  [/para gerenciar/gi, "to manage"],
  [/para facilitar/gi, "to facilitate"],
];

export const translateText = (text?: string, lang?: "PT" | "EN"): string => {
  if (!text) return "";
  if (lang !== "EN") return text;

  // Check exact match first
  if (dictionary[text]) return dictionary[text];

  let translated = text;
  for (const [pattern, replacement] of replacements) {
    translated = translated.replace(pattern, replacement);
  }

  return translated;
};

export const translateRichTextNode = (node: any, lang: "PT" | "EN"): any => {
  if (!node || lang !== "EN") return node;

  if (typeof node === "string") {
    return translateText(node, lang);
  }

  if (Array.isArray(node)) {
    return node.map((n) => translateRichTextNode(n, lang));
  }

  if (typeof node === "object") {
    const newNode = { ...node };
    if (typeof newNode.text === "string") {
      newNode.text = translateText(newNode.text, lang);
    }
    if (Array.isArray(newNode.children)) {
      newNode.children = newNode.children.map((child: any) =>
        translateRichTextNode(child, lang)
      );
    }
    return newNode;
  }

  return node;
};
