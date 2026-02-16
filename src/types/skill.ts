export type SkillSource = "builtin" | "custom";
export type SkillStatus = "active" | "installed" | "available";

export interface Skill {
  id: string;
  name: string;
  description: string;
  emoji: string;
  source: SkillSource;
  status: SkillStatus;
  category: string;
  homepage?: string;
  requires?: string[];
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
  notes?: string;
}
