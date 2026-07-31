/**
 * Generates a lightweight placeholder résumé PDF at public/rohit-ambre-resume.pdf.
 * Replace the output with a real résumé before going live.
 *
 * Usage: node scripts/generate-resume-pdf.mjs
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, "..", "public", "rohit-ambre-resume.pdf");

const lines = [
  ["ROHIT RAMESH AMBRE", 22, 0],
  ["Software Engineer  |  Mumbai, India", 12, 8],
  ["rohit.ambre@example.com  |  github.com/roxgg2  |  linkedin.com/in/rohit-ambre-b0b518260", 9, 6],
  ["", 10, 6],
  ["PROFILE", 12, 10],
  ["Software Engineer with 4+ years building scalable web platforms with React,", 10, 6],
  ["Next.js, TypeScript, Node.js and enterprise Drupal. Focused on performance,", 10, 4],
  ["accessibility and cloud-native delivery.", 10, 4],
  ["", 10, 6],
  ["EXPERIENCE", 12, 10],
  ["Software Engineer - Capgemini (2023 - Present)", 10, 6],
  ["- Led front-end architecture for multi-market enterprise platforms.", 9, 4],
  ["- Cut Largest Contentful Paint by 58% on a flagship portal.", 9, 4],
  ["- Reduced release cycle time from 6 days to under 8 hours.", 9, 4],
  ["Associate Software Engineer - Capgemini (2022 - 2023)", 10, 8],
  ["- Built reusable component library adopted by 4 delivery teams.", 9, 4],
  ["- Automated migration of 12,000+ content nodes.", 9, 4],
  ["Full-Stack Developer - Freelance (2021 - 2022)", 10, 8],
  ["- Launched 9 production websites averaging 95+ Lighthouse performance.", 9, 4],
  ["", 10, 6],
  ["SKILLS", 12, 10],
  ["React, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS,", 9, 6],
  ["Node.js, Express, PHP, Drupal, MySQL, PostgreSQL, MongoDB,", 9, 4],
  ["Docker, GitHub Actions, Azure, AWS, Git, Postman, Jira.", 9, 4],
  ["", 10, 6],
  ["EDUCATION", 12, 10],
  ["B.E. Computer Engineering - University of Mumbai (2018 - 2022)", 10, 6],
  ["", 10, 6],
  ["CERTIFICATIONS", 12, 10],
  ["Azure Fundamentals (AZ-900), Azure Developer Associate (AZ-204),", 9, 6],
  ["AWS Cloud Practitioner, AWS Developer Associate, Acquia Drupal 10.", 9, 4],
];

const escape = (text) => text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

let y = 780;
let stream = "BT\n";
for (const [text, size, gap] of lines) {
  y -= size + gap;
  if (!text) continue;
  const font = size >= 12 ? "/F2" : "/F1";
  stream += `${font} ${size} Tf\n1 0 0 1 56 ${y} Tm\n(${escape(text)}) Tj\n`;
}
stream += "ET";

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>",
  `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
];

let pdf = "%PDF-1.4\n";
const offsets = [];
objects.forEach((body, index) => {
  offsets.push(pdf.length);
  pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
});

const xrefStart = pdf.length;
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
offsets.forEach((offset) => {
  pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
});
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, pdf, "latin1");
console.log(`Wrote ${outPath}`);
