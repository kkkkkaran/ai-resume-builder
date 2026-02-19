<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import type { ResumeData, FormStep, Language, Skill, Experience, Project, BulletPoint } from './types'
import { useTranslations } from './translations'
import { enhanceBulletPoint } from './ai'
import { generatePdf } from './pdf'

// --- Language ---
const lang = ref<Language>('en')
const t = computed(() => useTranslations(lang.value))
function toggleLang() {
  lang.value = lang.value === 'en' ? 'hi' : 'en'
}

// --- Form Step ---
const steps: FormStep[] = ['personal', 'education', 'skills', 'experience', 'projects']
const currentStep = ref<FormStep>('personal')
const currentStepIndex = computed(() => steps.indexOf(currentStep.value))

function nextStep() {
  const idx = currentStepIndex.value
  if (idx < steps.length - 1) currentStep.value = steps[idx + 1]
}
function prevStep() {
  const idx = currentStepIndex.value
  if (idx > 0) currentStep.value = steps[idx - 1]
}

// --- Resume Data ---
const resume: ResumeData = reactive({
  personal: { name: '', email: '', phone: '', location: '', linkedin: '' },
  education: { degree: '', college: '', year: '', cgpa: '' },
  skills: [],
  experiences: [],
  projects: [],
})

// --- ID helper ---
let _id = 0
function uid(): string {
  return `id_${++_id}_${Date.now()}`
}

// --- Skills ---
const newSkill = ref('')
function addSkill() {
  const name = newSkill.value.trim()
  if (!name) return
  resume.skills.push({ id: uid(), name })
  newSkill.value = ''
}
function removeSkill(skill: Skill) {
  resume.skills = resume.skills.filter((s) => s.id !== skill.id)
}

// --- Experience ---
function addExperience() {
  resume.experiences.push({
    id: uid(),
    company: '',
    role: '',
    duration: '',
    bullets: [{ id: uid(), text: '' }],
  })
}
function removeExperience(exp: Experience) {
  resume.experiences = resume.experiences.filter((e) => e.id !== exp.id)
}
function addBullet(list: BulletPoint[]) {
  list.push({ id: uid(), text: '' })
}
function removeBullet(list: BulletPoint[], bullet: BulletPoint) {
  const idx = list.indexOf(bullet)
  if (idx !== -1) list.splice(idx, 1)
}

// --- Projects ---
function addProject() {
  resume.projects.push({
    id: uid(),
    name: '',
    description: '',
    bullets: [{ id: uid(), text: '' }],
  })
}
function removeProject(proj: Project) {
  resume.projects = resume.projects.filter((p) => p.id !== proj.id)
}

// --- AI Enhancement ---
async function enhance(bullet: BulletPoint) {
  if (!bullet.text.trim()) return
  bullet.isEnhancing = true
  bullet.showEnhanced = false
  try {
    const result = await enhanceBulletPoint(bullet.text)
    bullet.enhanced = result
    bullet.showEnhanced = true
  } catch {
    bullet.enhanced = undefined
  } finally {
    bullet.isEnhancing = false
  }
}
function acceptEnhanced(bullet: BulletPoint) {
  if (bullet.enhanced) {
    bullet.text = bullet.enhanced
    bullet.enhanced = undefined
    bullet.showEnhanced = false
  }
}
function rejectEnhanced(bullet: BulletPoint) {
  bullet.enhanced = undefined
  bullet.showEnhanced = false
}

// --- PDF ---
function downloadPdf() {
  generatePdf(resume)
}

// --- Show Preview Toggle (mobile) ---
const showPreview = ref(false)
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Header -->
    <header class="bg-surface border-b border-white/10 px-4 py-3 flex items-center justify-between shrink-0">
      <h1 class="text-lg font-bold text-primary-light tracking-tight">
        {{ t.appTitle }}
      </h1>
      <div class="flex items-center gap-3">
        <button
          @click="toggleLang"
          class="text-sm px-3 py-1 rounded-full border border-white/20 hover:border-primary-light hover:text-primary-light transition"
        >
          {{ t.languageToggle }}
        </button>
        <button
          @click="downloadPdf"
          class="text-sm px-4 py-1.5 rounded-lg bg-accent hover:bg-accent-dark text-black font-semibold transition"
        >
          {{ t.downloadPdf }}
        </button>
      </div>
    </header>

    <!-- Main content -->
    <div class="flex-1 flex flex-col lg:flex-row overflow-hidden">

      <!-- LEFT: Form -->
      <div class="w-full lg:w-1/2 overflow-y-auto p-4 lg:p-6">

        <!-- Progress bar -->
        <div class="mb-6">
          <div class="flex justify-between mb-2">
            <span
              v-for="(step, i) in steps"
              :key="step"
              class="text-xs font-medium cursor-pointer transition"
              :class="i <= currentStepIndex ? 'text-primary-light' : 'text-white/40'"
              @click="currentStep = step"
            >
              {{ t[step] }}
            </span>
          </div>
          <div class="w-full bg-white/10 rounded-full h-1.5">
            <div
              class="bg-primary h-1.5 rounded-full transition-all duration-300"
              :style="{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }"
            />
          </div>
          <p class="text-xs text-white/40 mt-1">
            {{ t.stepOf.replace('{current}', String(currentStepIndex + 1)).replace('{total}', String(steps.length)) }}
          </p>
        </div>

        <!-- Step: Personal -->
        <div v-if="currentStep === 'personal'" class="space-y-4">
          <h2 class="text-xl font-semibold text-white">{{ t.personal }}</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs text-white/60 mb-1">{{ t.name }}</label>
              <input v-model="resume.personal.name" class="form-input" :placeholder="t.name" />
            </div>
            <div>
              <label class="block text-xs text-white/60 mb-1">{{ t.email }}</label>
              <input v-model="resume.personal.email" type="email" class="form-input" :placeholder="t.email" />
            </div>
            <div>
              <label class="block text-xs text-white/60 mb-1">{{ t.phone }}</label>
              <input v-model="resume.personal.phone" class="form-input" :placeholder="t.phone" />
            </div>
            <div>
              <label class="block text-xs text-white/60 mb-1">{{ t.location }}</label>
              <input v-model="resume.personal.location" class="form-input" :placeholder="t.location" />
            </div>
          </div>
          <div>
            <label class="block text-xs text-white/60 mb-1">{{ t.linkedin }}</label>
            <input v-model="resume.personal.linkedin" class="form-input" :placeholder="t.linkedin" />
          </div>
        </div>

        <!-- Step: Education -->
        <div v-if="currentStep === 'education'" class="space-y-4">
          <h2 class="text-xl font-semibold text-white">{{ t.education }}</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs text-white/60 mb-1">{{ t.degree }}</label>
              <input v-model="resume.education.degree" class="form-input" :placeholder="t.degree" />
            </div>
            <div>
              <label class="block text-xs text-white/60 mb-1">{{ t.college }}</label>
              <input v-model="resume.education.college" class="form-input" :placeholder="t.college" />
            </div>
            <div>
              <label class="block text-xs text-white/60 mb-1">{{ t.year }}</label>
              <input v-model="resume.education.year" class="form-input" :placeholder="t.year" />
            </div>
            <div>
              <label class="block text-xs text-white/60 mb-1">{{ t.cgpa }}</label>
              <input v-model="resume.education.cgpa" class="form-input" :placeholder="t.cgpa" />
            </div>
          </div>
        </div>

        <!-- Step: Skills -->
        <div v-if="currentStep === 'skills'" class="space-y-4">
          <h2 class="text-xl font-semibold text-white">{{ t.skills }}</h2>
          <div class="flex gap-2">
            <input
              v-model="newSkill"
              class="form-input flex-1"
              :placeholder="t.skillPlaceholder"
              @keyup.enter="addSkill"
            />
            <button @click="addSkill" class="btn-primary whitespace-nowrap">{{ t.addSkill }}</button>
          </div>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in resume.skills"
              :key="skill.id"
              class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 text-primary-light text-sm"
            >
              {{ skill.name }}
              <button @click="removeSkill(skill)" class="hover:text-danger text-xs">{{ t.remove }}</button>
            </span>
          </div>
        </div>

        <!-- Step: Experience -->
        <div v-if="currentStep === 'experience'" class="space-y-4">
          <h2 class="text-xl font-semibold text-white">{{ t.experience }}</h2>
          <div v-for="exp in resume.experiences" :key="exp.id" class="bg-white/5 rounded-xl p-4 space-y-3 border border-white/10">
            <div class="flex justify-between items-start">
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3 flex-1">
                <input v-model="exp.role" class="form-input" :placeholder="t.role" />
                <input v-model="exp.company" class="form-input" :placeholder="t.company" />
                <input v-model="exp.duration" class="form-input" :placeholder="t.duration" />
              </div>
              <button @click="removeExperience(exp)" class="ml-2 text-danger/60 hover:text-danger text-lg">{{ t.remove }}</button>
            </div>

            <!-- Bullets -->
            <div v-for="bullet in exp.bullets" :key="bullet.id" class="space-y-2">
              <div class="flex gap-2 items-start">
                <span class="text-white/30 mt-2">•</span>
                <textarea
                  v-model="bullet.text"
                  class="form-input flex-1 min-h-[2.5rem] resize-y"
                  :placeholder="t.bulletPlaceholder"
                  rows="1"
                />
                <button
                  @click="enhance(bullet)"
                  :disabled="bullet.isEnhancing || !bullet.text.trim()"
                  class="btn-ai whitespace-nowrap shrink-0"
                >
                  {{ bullet.isEnhancing ? t.enhancing : t.enhanceWithAi }}
                </button>
                <button @click="removeBullet(exp.bullets, bullet)" class="text-danger/60 hover:text-danger text-sm mt-1">{{ t.remove }}</button>
              </div>

              <!-- Enhanced result -->
              <div v-if="bullet.showEnhanced && bullet.enhanced" class="ml-5 p-3 bg-success/10 border border-success/30 rounded-lg">
                <p class="text-sm text-success mb-2">{{ bullet.enhanced }}</p>
                <div class="flex gap-2">
                  <button @click="acceptEnhanced(bullet)" class="text-xs px-3 py-1 bg-success/20 text-success rounded hover:bg-success/30">{{ t.accept }}</button>
                  <button @click="rejectEnhanced(bullet)" class="text-xs px-3 py-1 bg-white/10 text-white/60 rounded hover:bg-white/20">{{ t.keepOriginal }}</button>
                </div>
              </div>
            </div>
            <button @click="addBullet(exp.bullets)" class="text-xs text-primary-light hover:underline">{{ t.addBullet }}</button>
          </div>
          <button @click="addExperience" class="btn-secondary w-full">{{ t.addExperience }}</button>
        </div>

        <!-- Step: Projects -->
        <div v-if="currentStep === 'projects'" class="space-y-4">
          <h2 class="text-xl font-semibold text-white">{{ t.projects }}</h2>
          <div v-for="proj in resume.projects" :key="proj.id" class="bg-white/5 rounded-xl p-4 space-y-3 border border-white/10">
            <div class="flex justify-between items-start">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1">
                <input v-model="proj.name" class="form-input" :placeholder="t.projectName" />
                <input v-model="proj.description" class="form-input" :placeholder="t.projectDescription" />
              </div>
              <button @click="removeProject(proj)" class="ml-2 text-danger/60 hover:text-danger text-lg">{{ t.remove }}</button>
            </div>

            <!-- Bullets -->
            <div v-for="bullet in proj.bullets" :key="bullet.id" class="space-y-2">
              <div class="flex gap-2 items-start">
                <span class="text-white/30 mt-2">•</span>
                <textarea
                  v-model="bullet.text"
                  class="form-input flex-1 min-h-[2.5rem] resize-y"
                  :placeholder="t.bulletPlaceholder"
                  rows="1"
                />
                <button
                  @click="enhance(bullet)"
                  :disabled="bullet.isEnhancing || !bullet.text.trim()"
                  class="btn-ai whitespace-nowrap shrink-0"
                >
                  {{ bullet.isEnhancing ? t.enhancing : t.enhanceWithAi }}
                </button>
                <button @click="removeBullet(proj.bullets, bullet)" class="text-danger/60 hover:text-danger text-sm mt-1">{{ t.remove }}</button>
              </div>

              <!-- Enhanced result -->
              <div v-if="bullet.showEnhanced && bullet.enhanced" class="ml-5 p-3 bg-success/10 border border-success/30 rounded-lg">
                <p class="text-sm text-success mb-2">{{ bullet.enhanced }}</p>
                <div class="flex gap-2">
                  <button @click="acceptEnhanced(bullet)" class="text-xs px-3 py-1 bg-success/20 text-success rounded hover:bg-success/30">{{ t.accept }}</button>
                  <button @click="rejectEnhanced(bullet)" class="text-xs px-3 py-1 bg-white/10 text-white/60 rounded hover:bg-white/20">{{ t.keepOriginal }}</button>
                </div>
              </div>
            </div>
            <button @click="addBullet(proj.bullets)" class="text-xs text-primary-light hover:underline">{{ t.addBullet }}</button>
          </div>
          <button @click="addProject" class="btn-secondary w-full">{{ t.addProject }}</button>
        </div>

        <!-- Navigation -->
        <div class="flex justify-between mt-8">
          <button
            v-if="currentStepIndex > 0"
            @click="prevStep"
            class="btn-secondary"
          >
            {{ t.back }}
          </button>
          <div v-else />
          <button
            v-if="currentStepIndex < steps.length - 1"
            @click="nextStep"
            class="btn-primary"
          >
            {{ t.next }}
          </button>
        </div>
      </div>

      <!-- Mobile preview toggle -->
      <button
        @click="showPreview = !showPreview"
        class="lg:hidden fixed bottom-4 right-4 z-50 bg-primary text-white rounded-full w-14 h-14 flex items-center justify-center text-xl shadow-lg"
      >
        {{ showPreview ? '✏️' : '👁️' }}
      </button>

      <!-- RIGHT: Preview -->
      <div
        class="w-full lg:w-1/2 bg-white overflow-y-auto border-l border-white/10"
        :class="showPreview ? 'fixed inset-0 z-40 lg:relative' : 'hidden lg:block'"
      >
        <div class="max-w-[210mm] mx-auto p-6 lg:p-10 min-h-full text-black">
          <!-- Name -->
          <h1 class="text-2xl font-bold text-center text-gray-900">
            {{ resume.personal.name || 'Your Name' }}
          </h1>
          <p class="text-center text-xs text-gray-500 mt-1">
            <template v-for="(part, i) in [resume.personal.email, resume.personal.phone, resume.personal.location, resume.personal.linkedin].filter(Boolean)" :key="i">
              <span v-if="i > 0"> | </span>{{ part }}
            </template>
          </p>
          <hr class="my-3 border-gray-300" />

          <!-- Education -->
          <template v-if="resume.education.degree || resume.education.college">
            <h2 class="text-sm font-bold text-indigo-800 uppercase tracking-wider mt-4 mb-1">Education</h2>
            <div class="flex justify-between">
              <p class="text-sm font-semibold text-gray-800">{{ resume.education.degree }}</p>
              <p class="text-sm text-gray-500">{{ resume.education.year }}</p>
            </div>
            <p class="text-xs text-gray-600">
              {{ resume.education.college }}
              <span v-if="resume.education.cgpa"> | CGPA: {{ resume.education.cgpa }}</span>
            </p>
          </template>

          <!-- Skills -->
          <template v-if="resume.skills.length">
            <h2 class="text-sm font-bold text-indigo-800 uppercase tracking-wider mt-4 mb-1">Skills</h2>
            <p class="text-xs text-gray-700">
              {{ resume.skills.map(s => s.name).join(', ') }}
            </p>
          </template>

          <!-- Experience -->
          <template v-if="resume.experiences.length">
            <h2 class="text-sm font-bold text-indigo-800 uppercase tracking-wider mt-4 mb-1">Experience</h2>
            <div v-for="exp in resume.experiences" :key="exp.id" class="mb-3">
              <div class="flex justify-between">
                <p class="text-sm font-semibold text-gray-800">{{ exp.role }}</p>
                <p class="text-sm text-gray-500">{{ exp.duration }}</p>
              </div>
              <p class="text-xs text-gray-600 italic">{{ exp.company }}</p>
              <ul class="mt-1 space-y-0.5">
                <li v-for="bullet in exp.bullets" :key="bullet.id" class="text-xs text-gray-700 flex gap-1">
                  <span>•</span>
                  <span>{{ bullet.enhanced && bullet.showEnhanced ? bullet.enhanced : bullet.text || '...' }}</span>
                </li>
              </ul>
            </div>
          </template>

          <!-- Projects -->
          <template v-if="resume.projects.length">
            <h2 class="text-sm font-bold text-indigo-800 uppercase tracking-wider mt-4 mb-1">Projects</h2>
            <div v-for="proj in resume.projects" :key="proj.id" class="mb-3">
              <p class="text-sm font-semibold text-gray-800">{{ proj.name }}</p>
              <p v-if="proj.description" class="text-xs text-gray-600 italic">{{ proj.description }}</p>
              <ul class="mt-1 space-y-0.5">
                <li v-for="bullet in proj.bullets" :key="bullet.id" class="text-xs text-gray-700 flex gap-1">
                  <span>•</span>
                  <span>{{ bullet.enhanced && bullet.showEnhanced ? bullet.enhanced : bullet.text || '...' }}</span>
                </li>
              </ul>
            </div>
          </template>

          <!-- Footer -->
          <p class="text-center text-[10px] text-gray-400 mt-8">{{ t.builtWith }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@reference "./style.css";

.form-input {
  @apply w-full bg-white/5 border border-white/15 rounded-lg px-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light/50 transition;
}
.btn-primary {
  @apply px-5 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium text-sm transition;
}
.btn-secondary {
  @apply px-5 py-2 bg-white/10 hover:bg-white/20 text-white/80 rounded-lg font-medium text-sm transition;
}
.btn-ai {
  @apply px-3 py-1.5 bg-purple-600/30 hover:bg-purple-600/50 text-purple-300 rounded-lg text-xs font-medium transition disabled:opacity-40 disabled:cursor-not-allowed;
}
</style>
