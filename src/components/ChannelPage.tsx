import { AboutPage } from '../pages/AboutPage'
import { ContactPage } from '../pages/ContactPage'
import { HomePage } from '../pages/HomePage'
import { ProjectsPage } from '../pages/ProjectsPage'
import type { Channel } from '../types/portfolio'

interface ChannelPageProps {
  channel: Channel
  onTune: (channel: Channel) => void
}

export function ChannelPage({ channel, onTune }: ChannelPageProps) {
  if (channel === 'home') return <HomePage onTune={onTune} />
  if (channel === 'about') return <AboutPage />
  if (channel === 'work') return <ProjectsPage />
  return <ContactPage />
}
