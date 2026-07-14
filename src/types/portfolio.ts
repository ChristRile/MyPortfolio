export type Channel = 'home' | 'about' | 'work' | 'contact'

export interface Project {
  id: string
  title: string
  category: string
  year: number
  href: string
}
