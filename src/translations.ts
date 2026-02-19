import type { Language } from './types'

type TranslationKeys = {
  appTitle: string
  personal: string
  education: string
  skills: string
  experience: string
  projects: string
  preview: string
  next: string
  back: string
  downloadPdf: string
  name: string
  email: string
  phone: string
  location: string
  linkedin: string
  degree: string
  college: string
  year: string
  cgpa: string
  addSkill: string
  skillPlaceholder: string
  addExperience: string
  company: string
  role: string
  duration: string
  addBullet: string
  bulletPlaceholder: string
  enhanceWithAi: string
  enhancing: string
  accept: string
  keepOriginal: string
  addProject: string
  projectName: string
  projectDescription: string
  stepOf: string
  languageToggle: string
  builtWith: string
  remove: string
}

const translations: Record<Language, TranslationKeys> = {
  en: {
    appTitle: 'AI Resume Builder',
    personal: 'Personal Info',
    education: 'Education',
    skills: 'Skills',
    experience: 'Experience',
    projects: 'Projects',
    preview: 'Preview',
    next: 'Next →',
    back: '← Back',
    downloadPdf: '📄 Download PDF',
    name: 'Full Name',
    email: 'Email',
    phone: 'Phone',
    location: 'Location',
    linkedin: 'LinkedIn URL',
    degree: 'Degree',
    college: 'College / University',
    year: 'Year',
    cgpa: 'CGPA / Percentage',
    addSkill: '+ Add Skill',
    skillPlaceholder: 'e.g. Python, React, Machine Learning',
    addExperience: '+ Add Experience',
    company: 'Company',
    role: 'Role / Title',
    duration: 'Duration',
    addBullet: '+ Add Bullet Point',
    bulletPlaceholder: 'Describe what you did...',
    enhanceWithAi: '✨ Enhance with AI',
    enhancing: '⏳ Enhancing...',
    accept: '✅ Accept',
    keepOriginal: '↩ Keep Original',
    addProject: '+ Add Project',
    projectName: 'Project Name',
    projectDescription: 'Short Description',
    stepOf: 'Step {current} of {total}',
    languageToggle: 'हिंदी',
    builtWith: 'Built with AI in 10 minutes',
    remove: '✕',
  },
  hi: {
    appTitle: 'AI रिज़्यूम बिल्डर',
    personal: 'व्यक्तिगत जानकारी',
    education: 'शिक्षा',
    skills: 'कौशल',
    experience: 'अनुभव',
    projects: 'प्रोजेक्ट्स',
    preview: 'प्रीव्यू',
    next: 'आगे →',
    back: '← पीछे',
    downloadPdf: '📄 PDF डाउनलोड करें',
    name: 'पूरा नाम',
    email: 'ईमेल',
    phone: 'फ़ोन',
    location: 'शहर',
    linkedin: 'LinkedIn URL',
    degree: 'डिग्री',
    college: 'कॉलेज / विश्वविद्यालय',
    year: 'वर्ष',
    cgpa: 'CGPA / प्रतिशत',
    addSkill: '+ कौशल जोड़ें',
    skillPlaceholder: 'जैसे Python, React, Machine Learning',
    addExperience: '+ अनुभव जोड़ें',
    company: 'कंपनी',
    role: 'पद',
    duration: 'अवधि',
    addBullet: '+ बुलेट पॉइंट जोड़ें',
    bulletPlaceholder: 'आपने क्या किया वो लिखें...',
    enhanceWithAi: '✨ AI से बेहतर बनाएं',
    enhancing: '⏳ सुधार हो रहा है...',
    accept: '✅ स्वीकार करें',
    keepOriginal: '↩ मूल रखें',
    addProject: '+ प्रोजेक्ट जोड़ें',
    projectName: 'प्रोजेक्ट का नाम',
    projectDescription: 'संक्षिप्त विवरण',
    stepOf: 'चरण {current} / {total}',
    languageToggle: 'English',
    builtWith: 'AI से 10 मिनट में बनाया',
    remove: '✕',
  },
}

export function useTranslations(lang: Language) {
  return translations[lang]
}
