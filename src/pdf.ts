import { jsPDF } from 'jspdf'
import type { ResumeData } from './types'

export function generatePdf(data: ResumeData) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const pageWidth = doc.internal.pageSize.getWidth()
  const margin = 20
  const contentWidth = pageWidth - margin * 2
  let y = margin

  function checkPageBreak(needed: number) {
    if (y + needed > 270) {
      doc.addPage()
      y = margin
    }
  }

  function drawLine() {
    doc.setDrawColor(180, 180, 180)
    doc.setLineWidth(0.3)
    doc.line(margin, y, pageWidth - margin, y)
    y += 4
  }

  // --- Header: Name ---
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(22)
  doc.setTextColor(30, 30, 30)
  doc.text(data.personal.name || 'Your Name', pageWidth / 2, y, { align: 'center' })
  y += 8

  // --- Contact line ---
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(80, 80, 80)
  const contactParts = [
    data.personal.email,
    data.personal.phone,
    data.personal.location,
    data.personal.linkedin,
  ].filter(Boolean)
  if (contactParts.length) {
    doc.text(contactParts.join('  |  '), pageWidth / 2, y, { align: 'center' })
  }
  y += 6
  drawLine()

  // --- Education ---
  if (data.education.degree || data.education.college) {
    checkPageBreak(20)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.setTextColor(50, 50, 120)
    doc.text('EDUCATION', margin, y)
    y += 6

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)
    doc.setTextColor(30, 30, 30)
    doc.text(data.education.degree, margin, y)
    if (data.education.year) {
      doc.setFont('helvetica', 'normal')
      doc.text(data.education.year, pageWidth - margin, y, { align: 'right' })
    }
    y += 5

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    doc.setTextColor(60, 60, 60)
    let eduDetail = data.education.college
    if (data.education.cgpa) eduDetail += ` | CGPA: ${data.education.cgpa}`
    doc.text(eduDetail, margin, y)
    y += 6
    drawLine()
  }

  // --- Skills ---
  if (data.skills.length > 0) {
    checkPageBreak(15)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.setTextColor(50, 50, 120)
    doc.text('SKILLS', margin, y)
    y += 6

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    doc.setTextColor(30, 30, 30)
    const skillText = data.skills.map((s) => s.name).join(', ')
    const skillLines = doc.splitTextToSize(skillText, contentWidth)
    doc.text(skillLines, margin, y)
    y += skillLines.length * 4 + 4
    drawLine()
  }

  // --- Experience ---
  if (data.experiences.length > 0) {
    checkPageBreak(15)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.setTextColor(50, 50, 120)
    doc.text('EXPERIENCE', margin, y)
    y += 6

    for (const exp of data.experiences) {
      checkPageBreak(20)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(10)
      doc.setTextColor(30, 30, 30)
      doc.text(exp.role || 'Role', margin, y)
      if (exp.duration) {
        doc.setFont('helvetica', 'normal')
        doc.text(exp.duration, pageWidth - margin, y, { align: 'right' })
      }
      y += 5

      doc.setFont('helvetica', 'italic')
      doc.setFontSize(9)
      doc.setTextColor(60, 60, 60)
      doc.text(exp.company || 'Company', margin, y)
      y += 5

      doc.setFont('helvetica', 'normal')
      doc.setFontSize(9)
      doc.setTextColor(30, 30, 30)
      for (const bullet of exp.bullets) {
        checkPageBreak(8)
        const bulletText = `• ${bullet.enhanced && bullet.showEnhanced ? bullet.enhanced : bullet.text}`
        const lines = doc.splitTextToSize(bulletText, contentWidth - 4)
        doc.text(lines, margin + 2, y)
        y += lines.length * 4 + 1
      }
      y += 3
    }
    drawLine()
  }

  // --- Projects ---
  if (data.projects.length > 0) {
    checkPageBreak(15)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.setTextColor(50, 50, 120)
    doc.text('PROJECTS', margin, y)
    y += 6

    for (const project of data.projects) {
      checkPageBreak(20)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(10)
      doc.setTextColor(30, 30, 30)
      doc.text(project.name || 'Project', margin, y)
      y += 5

      if (project.description) {
        doc.setFont('helvetica', 'italic')
        doc.setFontSize(9)
        doc.setTextColor(60, 60, 60)
        const descLines = doc.splitTextToSize(project.description, contentWidth)
        doc.text(descLines, margin, y)
        y += descLines.length * 4 + 1
      }

      doc.setFont('helvetica', 'normal')
      doc.setFontSize(9)
      doc.setTextColor(30, 30, 30)
      for (const bullet of project.bullets) {
        checkPageBreak(8)
        const bulletText = `• ${bullet.enhanced && bullet.showEnhanced ? bullet.enhanced : bullet.text}`
        const lines = doc.splitTextToSize(bulletText, contentWidth - 4)
        doc.text(lines, margin + 2, y)
        y += lines.length * 4 + 1
      }
      y += 3
    }
  }

  doc.save(`${data.personal.name || 'resume'}.pdf`)
}
