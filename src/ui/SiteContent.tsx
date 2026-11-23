import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { getSite } from '../content/site'
import { useLocale } from '../i18n'
import { ContentDialog } from './ContentDialog'

export function AboutProfile() {
  const site = getSite(useLocale())
  return (
    <div className="about">
      <div className="avatar" aria-hidden="true">{site.avatar}</div>
      <h2>{site.name}</h2>
      <p className="muted">
        {site.role} · {site.location} · <a href={site.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
      </p>
      <p>{site.bio}</p>
      <div className="chips">
        {site.skills.map(skill => <span key={skill} className="chip">{skill}</span>)}
      </div>
    </div>
  )
}

export function ProjectList() {
  const { projects } = getSite(useLocale())

  return (
    <div className="projects">
      {projects.map((project, index) => (
        <a key={project.id} className="project-card" href={project.url} target="_blank" rel="noreferrer"
          aria-label={`GitHub · ${project.name}`}>
          <img className="project-cover" src={project.cover} alt={project.name} width={1200} height={800}
            decoding="async" loading={index === 0 ? 'eager' : 'lazy'} />
          <div className="project-details">
            <p>{project.desc}</p>
            <div className="chips">
              {project.tech.map(tech => <span key={tech} className="chip">{tech}</span>)}
            </div>
          </div>
        </a>
      ))}
    </div>
  )
}

export function SiteContent({ view }: { view: 'about' | 'projects' }) {
  const { t } = useTranslation()
  const site = getSite(useLocale())
  const title = t(`navigation.${view}`)
  useEffect(() => { document.title = `${title} · ${site.title}` }, [title, site.title])

  return (
    <ContentDialog title={title} pageKey={view} className={view === 'projects' ? 'projects-dialog' : undefined}>
      <div className="site-content page">
        {view === 'about' ? <AboutProfile /> : <ProjectList />}
      </div>
    </ContentDialog>
  )
}
