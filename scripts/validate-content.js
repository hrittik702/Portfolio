import { statSync, existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { profile } from "../src/content/profile.js";
import { additionalRepositories, featuredProjects } from "../src/content/projects.js";
import { researchStudies } from "../src/content/research.js";
import { toolkitGroups } from "../src/content/toolkit.js";

const MAX_SVG_BYTES = 5 * 1024;
const errors = [];

function checkPublicAsset(assetHref, label) {
  if (!assetHref || !assetHref.startsWith("/")) {
    errors.push(`${label}: asset path "${assetHref}" must be root-relative ("/...")`);
    return;
  }
  const diskPath = path.join("public", assetHref.slice(1));
  if (!existsSync(diskPath)) {
    errors.push(`${label}: missing file on disk -> ${diskPath}`);
  }
}

checkPublicAsset(profile.portrait.src, "profile.portrait.src");
checkPublicAsset(profile.legacyResumePdf.href, "profile.legacyResumePdf.href");

const seenSlugs = new Set();
for (const project of featuredProjects) {
  if (!project.slug || seenSlugs.has(project.slug)) {
    errors.push(`Duplicate or empty project slug: ${project.slug}`);
  }
  seenSlugs.add(project.slug);

  if (!project.links?.repository?.startsWith("https://github.com/")) {
    errors.push(`Project ${project.slug}: invalid repository URL`);
  }
  if (!project.architecture?.nodes?.length || !project.architecture?.edges?.length) {
    errors.push(`Project ${project.slug}: missing interactive architecture nodes/edges`);
  }
  if (project.preview) {
    checkPublicAsset(project.preview.src, `project[${project.slug}].preview`);
    if (!project.preview.width || !project.preview.height) {
      errors.push(`Project ${project.slug}: preview missing explicit width/height`);
    }
  }
}

for (const repo of additionalRepositories) {
  if (!repo.repository?.startsWith("https://")) {
    errors.push(`Additional repo ${repo.name}: missing valid repository link`);
  }
}

for (const study of researchStudies) {
  if (!study.slug || !study.disclosureNotice || !study.pipelineStages?.length) {
    errors.push(`Research study ${study.slug}: incomplete disclosure or pipeline schema`);
  }
}

for (const group of toolkitGroups) {
  for (const skill of group.skills) {
    checkPublicAsset(skill.icon, `toolkit[${skill.name}]`);
  }
}

const toolkitDir = path.join("public", "Assets", "toolkit");
if (existsSync(toolkitDir)) {
  for (const file of readdirSync(toolkitDir)) {
    if (file.endsWith(".svg")) {
      const size = statSync(path.join(toolkitDir, file)).size;
      if (size > MAX_SVG_BYTES) {
        errors.push(
          `SVG budget exceeded: public/Assets/toolkit/${file} is ${size} B (max ${MAX_SVG_BYTES} B)`,
        );
      }
    }
  }
}

if (errors.length > 0) {
  console.error("Content & Asset Validation Failed:");
  for (const err of errors) console.error(" -", err);
  process.exit(1);
}

console.log(
  `Validated ${featuredProjects.length} case studies, ${researchStudies.length} research studies, and ${toolkitGroups.reduce((n, g) => n + g.skills.length, 0)} toolkit skills cleanly.`,
);
