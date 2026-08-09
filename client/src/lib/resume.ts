import { jsPDF } from "jspdf";
import {
  profile,
  experiences,
  education,
  skillCategories,
  softSkills,
  projects,
  achievements,
  certifications,
  extracurricular,
} from "@/data/portfolio";

/**
 * Generates a clean, single-column, ATS-friendly PDF resume directly from the
 * portfolio data (the single source of truth). Because it reads the same data
 * the website renders, the resume always stays in sync with the portfolio.
 *
 * ATS-friendly design choices:
 *  - Standard Helvetica font, real selectable text (no images/graphics)
 *  - Single column, top-to-bottom reading order
 *  - Plain section headings, simple bullet points, no tables or columns
 */

const MARGIN = 48; // pt
const PAGE = { width: 595.28, height: 841.89 }; // A4 in pt
const CONTENT_WIDTH = PAGE.width - MARGIN * 2;
const INK = { r: 17, g: 24, b: 39 };
const MUTED = { r: 90, g: 99, b: 112 };
const ACCENT = { r: 200, g: 78, b: 52 };

export function generateResumePdf() {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  let y = MARGIN;

  const ensureSpace = (needed: number) => {
    if (y + needed > PAGE.height - MARGIN) {
      doc.addPage();
      y = MARGIN;
    }
  };

  const setColor = (c: { r: number; g: number; b: number }) =>
    doc.setTextColor(c.r, c.g, c.b);

  const text = (
    value: string,
    x: number,
    opts: { size?: number; style?: "normal" | "bold" | "italic"; color?: typeof INK } = {}
  ) => {
    doc.setFont("helvetica", opts.style ?? "normal");
    doc.setFontSize(opts.size ?? 10);
    setColor(opts.color ?? INK);
    doc.text(value, x, y);
  };

  const wrapped = (
    value: string,
    x: number,
    width: number,
    opts: { size?: number; style?: "normal" | "bold" | "italic"; color?: typeof INK; lineHeight?: number } = {}
  ) => {
    doc.setFont("helvetica", opts.style ?? "normal");
    doc.setFontSize(opts.size ?? 10);
    setColor(opts.color ?? INK);
    const lines = doc.splitTextToSize(value, width) as string[];
    const lh = opts.lineHeight ?? (opts.size ?? 10) + 4;
    lines.forEach((line) => {
      ensureSpace(lh);
      doc.text(line, x, y);
      y += lh;
    });
  };

  const sectionHeading = (label: string) => {
    ensureSpace(34);
    y += 12;
    text(label.toUpperCase(), MARGIN, { size: 11, style: "bold", color: ACCENT });
    y += 6;
    doc.setDrawColor(ACCENT.r, ACCENT.g, ACCENT.b);
    doc.setLineWidth(1);
    doc.line(MARGIN, y, PAGE.width - MARGIN, y);
    y += 16;
  };

  // ---------- Header ----------
  text(profile.name, MARGIN, { size: 22, style: "bold" });
  y += 20;
  text(profile.roles.join("  |  "), MARGIN, { size: 10.5, color: MUTED });
  y += 16;
  const contactLine = [
    profile.email,
    profile.location,
    `linkedin.com/in/${profile.linkedinUser}`,
    `github.com/${profile.githubUser}`,
  ].join("   •   ");
  wrapped(contactLine, MARGIN, CONTENT_WIDTH, { size: 9, color: MUTED, lineHeight: 12 });

  // ---------- Summary ----------
  sectionHeading("Professional Summary");
  wrapped(profile.summary, MARGIN, CONTENT_WIDTH, { size: 10, lineHeight: 14 });

  // ---------- Experience ----------
  sectionHeading("Experience");
  experiences.forEach((exp) => {
    ensureSpace(40);
    text(`${exp.title} — ${exp.company}`, MARGIN, { size: 10.5, style: "bold" });
    const period = exp.status ? `${exp.period} (${exp.status})` : exp.period;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    setColor(MUTED);
    doc.text(period, PAGE.width - MARGIN, y, { align: "right" });
    y += 13;
    text(exp.location, MARGIN, { size: 9, style: "italic", color: MUTED });
    y += 14;
    wrapped(exp.description, MARGIN, CONTENT_WIDTH, { size: 10, lineHeight: 14 });
    wrapped(`Key areas: ${exp.skills.join(", ")}`, MARGIN, CONTENT_WIDTH, {
      size: 9.5,
      color: MUTED,
      lineHeight: 13,
    });
    y += 4;
  });

  // ---------- Education ----------
  sectionHeading("Education");
  education.forEach((edu) => {
    ensureSpace(30);
    text(edu.degree, MARGIN, { size: 10.5, style: "bold" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    setColor(MUTED);
    doc.text(edu.period, PAGE.width - MARGIN, y, { align: "right" });
    y += 13;
    text(`${edu.institution}, ${edu.location} — ${edu.grade}`, MARGIN, {
      size: 9.5,
      color: MUTED,
    });
    y += 15;
  });

  // ---------- Technical Skills ----------
  sectionHeading("Technical Skills");
  skillCategories.forEach((cat) => {
    ensureSpace(22);
    const label = `${cat.title}: `;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    setColor(INK);
    doc.text(label, MARGIN, y);
    const labelWidth = doc.getTextWidth(label);
    doc.setFont("helvetica", "normal");
    setColor(MUTED);
    const list = cat.skills.map((s) => s.name).join(", ");
    const lines = doc.splitTextToSize(list, CONTENT_WIDTH - labelWidth) as string[];
    lines.forEach((line, i) => {
      ensureSpace(13);
      doc.text(line, MARGIN + (i === 0 ? labelWidth : 0), y);
      y += 13;
    });
    y += 3;
  });

  // ---------- Additional Strengths ----------
  sectionHeading("Additional Strengths");
  wrapped(softSkills.map((s) => s.name).join(", "), MARGIN, CONTENT_WIDTH, {
    size: 10,
    lineHeight: 14,
  });

  // ---------- Projects ----------
  sectionHeading("Key Projects");
  projects.forEach((p) => {
    ensureSpace(34);
    text(p.title, MARGIN, { size: 10.5, style: "bold" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    setColor(MUTED);
    doc.text(p.date, PAGE.width - MARGIN, y, { align: "right" });
    y += 13;
    wrapped(p.description, MARGIN, CONTENT_WIDTH, { size: 9.5, lineHeight: 13 });
    wrapped(`Tech: ${p.tech.join(", ")}`, MARGIN, CONTENT_WIDTH, {
      size: 9,
      color: MUTED,
      lineHeight: 12,
    });
    y += 5;
  });

  // ---------- Achievements & Certifications ----------
  sectionHeading("Achievements & Certifications");
  achievements.forEach((a) => {
    ensureSpace(16);
    wrapped(`• ${a.title} — ${a.subtitle}, ${a.organization}`, MARGIN, CONTENT_WIDTH, {
      size: 10,
      lineHeight: 14,
    });
  });
  certifications.forEach((c) => {
    ensureSpace(16);
    wrapped(`• ${c.title} — ${c.platform} (${c.date})`, MARGIN, CONTENT_WIDTH, {
      size: 10,
      lineHeight: 14,
    });
  });

  // ---------- Leadership & Volunteering ----------
  sectionHeading("Leadership & Volunteering");
  extracurricular.forEach((e) => {
    ensureSpace(20);
    text(`${e.title} — ${e.organization}`, MARGIN, { size: 10, style: "bold" });
    y += 13;
    wrapped(e.description, MARGIN, CONTENT_WIDTH, { size: 9.5, color: MUTED, lineHeight: 13 });
    y += 3;
  });

  doc.save("A N Swathi Resume.pdf");
}
