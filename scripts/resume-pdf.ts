/**
 * Renders resume.md as a LaTeX PDF at public/kevin-nguyen-resume.pdf.
 *
 * resume.md is the source. Its work region is also included on the landing
 * page, so each job carries PDF-only bullets in a `<!-- pdf <location> -->`
 * comment (or a `<!-- pdf-line -->` one-liner for contracts) that the site
 * doesn't show. Everything outside that region is only used here. The script
 * emits a classic one-column LaTeX resume and compiles it with Tectonic.
 *
 *   bun run resume:pdf      (needs `brew install tectonic`)
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { $ } from "bun";

const ROOT = join(import.meta.dir, "..");
const OUT_DIR = join(ROOT, "public");
const NAME = "Kevin Nguyen";
const PDF = "kevin-nguyen-resume";

const src = readFileSync(join(ROOT, "resume.md"), "utf8").replace(/^---[\s\S]*?---\n/, "");

// ---------- inline conversion ----------
const SPECIAL: Record<string, string> = {
  "\\": "\\textbackslash{}",
  "&": "\\&",
  "%": "\\%",
  $: "\\$",
  "#": "\\#",
  _: "\\_",
  "{": "\\{",
  "}": "\\}",
  "~": "$\\sim$",
  "^": "\\^{}",
  "<": "$<$",
  ">": "$>$",
  "→": "$\\rightarrow$",
  "×": "$\\times$",
  "≈": "$\\approx$",
};
const esc = (s: string) => s.replace(/[\\&%$#_{}~^<>→×≈]/g, (c) => SPECIAL[c]);


/** Markdown inline (bold, code, links) -> LaTeX. */
function inline(md: string): string {
  const out: string[] = [];
  const re = /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  for (const m of md.matchAll(re)) {
    out.push(quotes(esc(md.slice(last, m.index))));
    if (m[1] !== undefined) out.push(`\\textbf{${inline(m[1])}}`);
    else if (m[2] !== undefined) out.push(`\\texttt{${esc(m[2])}}`);
    else out.push(`\\href{${m[4].replace(/[%#]/g, "\\$&")}}{\\underline{${inline(m[3])}}}`);
    last = m.index! + m[0].length;
  }
  out.push(quotes(esc(md.slice(last))));
  return out.join("");
}
const quotes = (s: string) => s.replace(/(^|[\s(])"/g, "$1``").replace(/"/g, "''");


// ---------- extract the page ----------
const links = [...src.match(/<div class="links">([\s\S]*?)<\/div>/)![1].matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)]
  .filter(([, href]) => !href.startsWith("javascript:") && !href.endsWith(".pdf"))
  .map(([, href, text]) => ({ href, text }));

// Markdown body, minus raw HTML blocks (but keeping the <!-- pdf --> comments).
const md = src
  .replace(/<footer[\s\S]*?<\/footer>/, "")
  .replace(/<div[^>]*>[\s\S]*?<\/div>/g, "");

// The landing page shows the long, grouped bullets from the work region. The PDF
// prefers a job's `<!-- pdf <location> ... -->` bullets, or its `<!-- pdf-line ... -->`
// one-liner, and skips everything else in that job.
const SECTION_TITLES: Record<string, string> = {
  "work experience": "Work Experience",
  "contract work": "Work Experience -- Contract",
};
const dateRange = (d: string) => d.replace(/Current/, "Present").replace(/ - /, " -- ");

// ---------- emit LaTeX ----------
const body: string[] = [];
let inList = false; // inside \resumeItemListStart
let inHeadings = false; // inside \resumeSubHeadingListStart
let section = "";
const closeItems = () => inList && (body.push("\\resumeItemListEnd"), (inList = false));
const closeHeadings = () => {
  closeItems();
  if (inHeadings) body.push("\\resumeSubHeadingListEnd"), (inHeadings = false);
};
const openHeadings = () => inHeadings || (body.push("\\resumeSubHeadingListStart"), (inHeadings = true));
const openItems = () => inList || (body.push("\\resumeItemListStart"), (inList = true));

const lines = md.split("\n");
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  let m: RegExpMatchArray | null;
  if ((m = line.match(/^## (.+)/))) {
    closeHeadings();
    section = m[1].trim();
    body.push(`\\section{${inline(SECTION_TITLES[section.toLowerCase()] ?? section)}}`);
  } else if ((m = line.match(/^### (.+)/))) {
    closeItems();
    openHeadings();
    const job = m[1].trim().match(/^(.+?) [-—] (.+?)(?: \(([^)]+)\))?$/);
    if (!job) throw new Error(`Unrecognised job heading: ${line}`);
    const [, org, role, dates = ""] = job;

    // This job's lines, up to the next heading.
    let end = i + 1;
    while (end < lines.length && !/^#{2,3} /.test(lines[end])) end++;
    const chunk = lines.slice(i + 1, end);
    i = end - 1;

    const one = chunk.join("\n").match(/<!-- pdf-line (.+?) -->/);
    if (one) {
      const r = role.replace(/ \(Contract\)$/, "");
      body.push(`\\resumeLine{\\textbf{${inline(org)}}, ${inline(r)}: ${inline(one[1])}}{${inline(dateRange(dates))}}`);
      continue;
    }
    const start = chunk.findIndex((l) => l.startsWith("<!-- pdf "));
    if (start < 0) throw new Error(`No <!-- pdf --> block for "${org}" in resume.md`);
    const location = chunk[start].slice("<!-- pdf ".length).trim();
    body.push(`\\resumeSubheading{${inline(role)}}{${inline(dateRange(dates))}}{${inline(org)}}{${inline(location)}}`);
    for (const l of chunk.slice(start + 1)) {
      if (l.startsWith("-->")) break;
      const item = l.match(/^- (.+)/);
      if (item) openItems(), body.push(`\\resumeItem{${inline(item[1].trim())}}`);
    }
  } else if ((m = line.match(/^- (.+)/))) {
    // Bulleted sections without jobs: "**Label** text" or "**Label:** text".
    const item = m[1].trim();
    const tool = /^toolbox/i.test(section) && item.match(/^\*\*([^*]+)\*\* (.+)$/);
    openHeadings();
    body.push(`\\resumeSubItem{${tool ? `\\textbf{${inline(tool[1])}:} ${inline(tool[2])}` : inline(item)}}`);
  }
}
closeHeadings();

const email = links.find((l) => l.href.startsWith("mailto:"));
const contact = [
  "Sydney, NSW",
  ...(email ? [`\\href{${email.href}}{\\underline{${esc(email.text)}}}`] : []),
  ...links.filter((l) => l !== email && !/linkedin/i.test(l.href)).map((l) => `\\href{${l.href}}{\\underline{${esc(l.text)}}}`),
  "\\href{https://kndwin.dev}{\\underline{Website}}",
  ...links.filter((l) => /linkedin/i.test(l.href)).map((l) => `\\href{${l.href}}{\\underline{${esc(l.text)}}}`),
].join(" $|$ ");

const tex = String.raw`%-------------------------
% ${NAME} — generated from resume.md by scripts/resume-pdf.ts. Do not edit.
%-------------------------
\documentclass[letterpaper,10.5pt]{article}

\usepackage{latexsym}
\usepackage[empty]{fullpage}
\usepackage{titlesec}
\usepackage[usenames,dvipsnames]{color}
\usepackage{enumitem}
\usepackage[hidelinks]{hyperref}
\usepackage{fancyhdr}
\usepackage[english]{babel}
\usepackage{tabularx}

\pagestyle{fancy}
\fancyhf{}
\fancyfoot[C]{\small ${NAME}}
\renewcommand{\headrulewidth}{0pt}
\renewcommand{\footrulewidth}{0pt}

\addtolength{\oddsidemargin}{-0.5in}
\addtolength{\evensidemargin}{-0.5in}
\addtolength{\textwidth}{1in}
\addtolength{\topmargin}{-0.6in}
\addtolength{\textheight}{0.9in}
\setlength{\footskip}{24pt}

\urlstyle{same}
\raggedbottom
\raggedright
\setlength{\tabcolsep}{0in}

\titleformat{\section}{\vspace{-4pt}\scshape\raggedright\large}{}{0em}{}[\color{black}\titlerule\vspace{-4pt}]

\newcommand{\resumeItem}[1]{\item\small{#1\vspace{-2pt}}}
\newcommand{\resumeSubheading}[4]{
  \vspace{1pt}\item
    \begin{tabular*}{0.97\textwidth}[t]{l@{\extracolsep{\fill}}r}
      \textbf{#1} & #2 \\
      \textit{\small #3} & \textit{\small #4} \\
    \end{tabular*}\vspace{-7pt}
}
\newcommand{\resumeSubItem}[1]{\resumeItem{#1}\vspace{-1pt}}
\newcommand{\resumeLine}[2]{
  \item\small
    \begin{tabular*}{0.97\textwidth}[t]{l@{\extracolsep{\fill}}r}
      #1 & #2 \\
    \end{tabular*}\vspace{-6pt}
}
\renewcommand\labelitemii{$\vcenter{\hbox{\tiny$\bullet$}}$}
\newcommand{\resumeSubHeadingListStart}{\begin{itemize}[leftmargin=0.15in, label={}, itemsep=0pt]}
\newcommand{\resumeSubHeadingListEnd}{\end{itemize}}
\newcommand{\resumeItemListStart}{\begin{itemize}[leftmargin=0.22in]}
\newcommand{\resumeItemListEnd}{\end{itemize}\vspace{-5pt}}

\begin{document}

\begin{center}
  \textbf{\Huge \scshape ${NAME}} \\ \vspace{2pt}
  ${contact}
\end{center}

${body.join("\n")}

\end{document}
`;

mkdirSync(OUT_DIR, { recursive: true });
const texPath = join(tmpdir(), `${PDF}.tex`); // keep the .tex out of the published site
writeFileSync(texPath, tex);
await $`tectonic --chatter minimal --outdir ${OUT_DIR} ${texPath}`;
console.log(`wrote public/${PDF}.pdf`);
