import type { Channel, Project } from '../types/portfolio'

export const channelNumbers: Record<Channel, string> = {
  home: '01',
  about: '02',
  work: '03',
  contact: '04',
}

export const projects: Project[] = [
  { id: '01', title: 'Project Alpha', category: 'WEB DESIGN', year: 2026, href: '#project-one' },
  { id: '02', title: 'Signal Studio', category: 'DEVELOPMENT', year: 2026, href: '#project-two' },
  { id: '03', title: 'New Frequency', category: 'EXPERIMENT', year: 2025, href: '#project-three' },
]
