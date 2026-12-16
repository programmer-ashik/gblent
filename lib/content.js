import fs from "fs/promises";
import path from "path";

const CONTENT_PATH = path.join(process.cwd(), "data", "site-content.json");

export async function getContent() {
  const raw = await fs.readFile(CONTENT_PATH, "utf-8");
  return JSON.parse(raw);
}

export async function getSection(section) {
  const content = await getContent();
  return content[section] ?? null;
}

export async function updateSection(section, data) {
  const content = await getContent();
  if (!(section in content)) {
    throw new Error(`Unknown section: ${section}`);
  }
  content[section] = data;
  await fs.writeFile(CONTENT_PATH, JSON.stringify(content, null, 2), "utf-8");
  return content[section];
}

export async function updateCompany(data) {
  const content = await getContent();
  content.company = { ...content.company, ...data };
  await fs.writeFile(CONTENT_PATH, JSON.stringify(content, null, 2), "utf-8");
  return content.company;
}
