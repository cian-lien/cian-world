import { describe, expect, it } from 'vitest'
import { getSite } from './site'

describe('localized profile and projects', () => {
  it('translates the profile and each stable project/bookmark identity', () => {
    const chinese = getSite('zh-CN')
    const english = getSite('en')
    expect(chinese.role).toBe('AI 全栈工程师')
    expect(english.role).toBe('AI full-stack engineer')
    const englishCandleAxis = english.projects.find(project => project.id === 'candlex')
    const chineseCandleAxis = chinese.projects.find(project => project.id === 'candlex')
    expect(englishCandleAxis?.name).toBe('CandleAxis')
    expect(englishCandleAxis?.desc).toContain('A Flutter chart component')
    expect(chineseCandleAxis?.desc).toContain('Flutter 金融图表组件')
    expect(english.links.find(link => link.id === 'email')?.name).toBe('Email')
  })

  it('keeps shared identity, links and technologies attached to their stable IDs', () => {
    const chinese = getSite('zh-CN')
    const english = getSite('en')
    expect(english.name).toBe(chinese.name)
    expect(english.title).toBe(chinese.title)
    expect(english.avatar).toBe(chinese.avatar)
    expect(english.githubUrl).toBe(chinese.githubUrl)
    expect(chinese.links.find(link => link.id === 'github')?.url).toBe(chinese.githubUrl)
    expect(english.skills).toEqual(chinese.skills)
    const projectIdentity = ({ desc, ...project }: typeof english.projects[number]) => project
    expect(english.projects.map(projectIdentity)).toEqual(chinese.projects.map(projectIdentity))
    expect(new Set(english.projects.map(project => project.cover)).size).toBe(english.projects.length)
    expect(english.links.map(link => [link.id, link.icon, link.url])).toEqual(chinese.links.map(link => [link.id, link.icon, link.url]))
    expect(new Set(english.projects.map(project => project.id)).size).toBe(english.projects.length)
  })
})
