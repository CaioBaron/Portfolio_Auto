import { Projects } from '@/app/types/projects'
import Image from 'next/image'

type ProjectCardProps = {
  project: Projects
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const technologies = project.technologies.map((x) => x.name).join(', ')
  const imageUrl = project.thumbnail?.url

  return (
    <div className="rounded-lg h-[436px] flex flex-col bg-gray-800 overflow-hidden group transition-all border-2 border-gray-800 hover:border-purple-900  opacity-70 hover:opacity-100">
      <div className="w-full h-48 overflow-hidden">
        {imageUrl ? (
          <Image
            width={380}
            height={200}
            className="w-full h-full object-cover group-hover:scale-110 duration-500 transition-all"
            alt={`Thumbnail do projeto ${project.title}`}
            src={imageUrl}
            unoptimized
          />
        ) : (
          <div className="w-full h-full bg-gray-700 flex items-center justify-center text-gray-400">
            <p>Sem imagem</p>
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col p-8">
        <strong className="font-medium text-gray-50/90 group-hover:text-purple-800 transition-all">
          {project.title}
        </strong>
        <p className="mt-2 text-gray-400 line-clamp-4">
          {project.shortDescription}
        </p>

        <span className="text-gray-300 text-sm font-medium block mt-auto truncate">
          {technologies}
        </span>
      </div>
    </div>
  )
}
