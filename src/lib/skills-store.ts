import { Skill } from "@/types/skill";
import { builtinSkills } from "@/data/skills";
import fs from "fs";
import path from "path";

const CUSTOM_SKILLS_PATH = path.join(process.cwd(), "src/data/custom-skills.json");

function readCustomSkills(): Skill[] {
  try {
    if (fs.existsSync(CUSTOM_SKILLS_PATH)) {
      const data = fs.readFileSync(CUSTOM_SKILLS_PATH, "utf-8");
      return JSON.parse(data);
    }
  } catch {
    // ignore
  }
  return [];
}

function writeCustomSkills(skills: Skill[]): void {
  fs.writeFileSync(CUSTOM_SKILLS_PATH, JSON.stringify(skills, null, 2), "utf-8");
}

export function getAllSkills(): Skill[] {
  const custom = readCustomSkills();
  return [...builtinSkills, ...custom];
}

export function getCustomSkills(): Skill[] {
  return readCustomSkills();
}

export function addCustomSkill(skill: Skill): Skill {
  const customs = readCustomSkills();
  skill.source = "custom";
  skill.createdAt = new Date().toISOString();
  skill.updatedAt = new Date().toISOString();
  customs.push(skill);
  writeCustomSkills(customs);
  return skill;
}

export function updateSkill(id: string, updates: Partial<Skill>): Skill | null {
  // Check custom skills first
  const customs = readCustomSkills();
  const idx = customs.findIndex((s) => s.id === id);
  if (idx !== -1) {
    customs[idx] = { ...customs[idx], ...updates, updatedAt: new Date().toISOString() };
    writeCustomSkills(customs);
    return customs[idx];
  }
  return null;
}

export function deleteCustomSkill(id: string): boolean {
  const customs = readCustomSkills();
  const filtered = customs.filter((s) => s.id !== id);
  if (filtered.length < customs.length) {
    writeCustomSkills(filtered);
    return true;
  }
  return false;
}

export function toggleSkillStatus(id: string): Skill | null {
  // For builtin skills, we track overrides in custom-skills.json with a special flag
  const allSkills = getAllSkills();
  const skill = allSkills.find((s) => s.id === id);
  if (!skill) return null;

  if (skill.source === "custom") {
    const customs = readCustomSkills();
    const idx = customs.findIndex((s) => s.id === id);
    if (idx !== -1) {
      customs[idx].status = customs[idx].status === "active" ? "available" : "active";
      customs[idx].updatedAt = new Date().toISOString();
      writeCustomSkills(customs);
      return customs[idx];
    }
  }

  return skill;
}
