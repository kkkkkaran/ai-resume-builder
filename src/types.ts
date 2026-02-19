export interface PersonalInfo {
  name: string
  email: string
  phone: string
  location: string
  linkedin: string
}

export interface Education {
  degree: string
  college: string
  year: string
  cgpa: string
}

export interface Skill {
  id: string
  name: string
}

export interface BulletPoint {
  id: string
  text: string
  enhanced?: string
  isEnhancing?: boolean
  showEnhanced?: boolean
}

export interface Experience {
  id: string
  company: string
  role: string
  duration: string
  bullets: BulletPoint[]
}

export interface Project {
  id: string
  name: string
  description: string
  bullets: BulletPoint[]
}

export interface ResumeData {
  personal: PersonalInfo
  education: Education
  skills: Skill[]
  experiences: Experience[]
  projects: Project[]
}

export type FormStep = 'personal' | 'education' | 'skills' | 'experience' | 'projects'

export type Language = 'en' | 'hi'
