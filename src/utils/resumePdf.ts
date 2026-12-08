import { jsPDF } from 'jspdf';
import { PROFILE } from '../data/portfolio';

export function downloadResumePdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 44;
  const contentWidth = pageWidth - marginX * 2;
  let y = 48;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 44) {
      doc.addPage();
      y = 48;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(34);
    y += 8;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(37, 99, 235);
    doc.text(title.toUpperCase(), marginX, y);
    y += 5;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.75);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 14;
  };

  const drawWrappedText = (
    text: string,
    x: number,
    maxWidth: number,
    fontSize: number,
    lineHeight: number,
    style: 'normal' | 'bold' = 'normal',
    color: [number, number, number] = [30, 41, 59]
  ) => {
    doc.setFont('helvetica', style);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, maxWidth) as string[];
    ensureSpace(lines.length * lineHeight + 4);
    doc.text(lines, x, y);
    y += lines.length * lineHeight;
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42);
  doc.text(PROFILE.fullName.toUpperCase(), marginX, y);
  y += 16;

  drawWrappedText(
    PROFILE.headline,
    marginX,
    contentWidth,
    9.5,
    13,
    'bold',
    [71, 85, 105]
  );
  y += 2;

  const contactLine1 = `Email: ${PROFILE.contact.personalEmail}  |  College Email: ${PROFILE.contact.collegeEmail}`;
  const contactLine2 = `Phone: ${PROFILE.contact.phone}  |  GitHub: ${PROFILE.contact.githubUsername}  |  LinkedIn: ${PROFILE.contact.linkedinLabel}`;
  drawWrappedText(contactLine1, marginX, contentWidth, 8.8, 12, 'normal', [51, 65, 85]);
  drawWrappedText(contactLine2, marginX, contentWidth, 8.8, 12, 'normal', [51, 65, 85]);
  y += 4;

  // Profile Summary
  drawSectionHeading('Profile Summary');
  drawWrappedText(PROFILE.heroIntro, marginX, contentWidth, 9.5, 13.5, 'normal', [30, 41, 59]);
  y += 4;

  // Education
  drawSectionHeading('Education');
  drawWrappedText(
    `${PROFILE.education.degree} — ${PROFILE.education.specialization}`,
    marginX,
    contentWidth,
    10,
    13.5,
    'bold',
    [15, 23, 42]
  );
  drawWrappedText(
    `${PROFILE.education.institution}  |  ${PROFILE.education.period}  |  CGPA: ${PROFILE.education.cgpa}`,
    marginX,
    contentWidth,
    9.3,
    13,
    'normal',
    [71, 85, 105]
  );
  y += 4;

  // Technical Skills & Additional Interests
  drawSectionHeading('Technical Skills & Interests');
  PROFILE.technicalSkills.forEach((group) => {
    drawWrappedText(
      `${group.category}: ${group.items.join(', ')}`,
      marginX,
      contentWidth,
      9.4,
      13.5,
      'normal',
      [30, 41, 59]
    );
  });
  drawWrappedText(
    `Additional Interests: ${PROFILE.additionalInterests
      .map((i) => i.title)
      .join(', ')}`,
    marginX,
    contentWidth,
    9.4,
    13.5,
    'normal',
    [51, 65, 85]
  );
  y += 4;

  // Projects
  drawSectionHeading('Projects');
  PROFILE.projects.forEach((project, index) => {
    ensureSpace(48);
    drawWrappedText(
      `${project.title} (${project.category})`,
      marginX,
      contentWidth,
      10,
      13.5,
      'bold',
      [15, 23, 42]
    );
    drawWrappedText(
      project.description,
      marginX,
      contentWidth,
      9.3,
      13,
      'normal',
      [30, 41, 59]
    );
    project.features.forEach((feat) => {
      drawWrappedText(
        `• ${feat}`,
        marginX + 10,
        contentWidth - 10,
        9,
        12.5,
        'normal',
        [51, 65, 85]
      );
    });
    if (index < PROFILE.projects.length - 1) y += 5;
  });
  y += 4;

  // Hackathons & Technical Competitions
  drawSectionHeading('Hackathons & Technical Competitions');
  PROFILE.competitions.forEach((comp) => {
    ensureSpace(32);
    const meta = [comp.date, comp.location].filter(Boolean).join(' · ');
    drawWrappedText(
      meta ? `${comp.title} — ${meta}` : comp.title,
      marginX,
      contentWidth,
      9.5,
      13,
      'bold',
      [15, 23, 42]
    );
    drawWrappedText(
      comp.description,
      marginX + 10,
      contentWidth - 10,
      9,
      12.5,
      'normal',
      [51, 65, 85]
    );
    y += 3;
  });
  y += 4;

  // Certifications & Achievements
  drawSectionHeading('Certifications & Achievements');
  PROFILE.certifications.forEach((cert) => {
    ensureSpace(30);
    const meta = [cert.issuer, cert.date, cert.location]
      .filter(Boolean)
      .join(' · ');
    drawWrappedText(
      `${cert.title} (${meta})`,
      marginX,
      contentWidth,
      9.5,
      13,
      'bold',
      [15, 23, 42]
    );
    drawWrappedText(
      cert.description,
      marginX + 10,
      contentWidth - 10,
      9,
      12.5,
      'normal',
      [51, 65, 85]
    );
    y += 3;
  });
  y += 4;

  // Professional Skills & Languages
  drawSectionHeading('Professional Skills & Languages');
  drawWrappedText(
    `Professional Skills: ${PROFILE.professionalSkills.join(' · ')}`,
    marginX,
    contentWidth,
    9.3,
    13.5,
    'normal',
    [30, 41, 59]
  );
  drawWrappedText(
    `Languages: ${PROFILE.languages
      .map((l) => `${l.language} (${l.proficiency})`)
      .join(' · ')}`,
    marginX,
    contentWidth,
    9.3,
    13.5,
    'normal',
    [30, 41, 59]
  );

  doc.save('Rimmalapudi_Sai_Roopa_Resume.pdf');
}
