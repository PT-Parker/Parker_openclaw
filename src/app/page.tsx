import SkillsDashboard from "@/components/SkillsDashboard";
import { getAllSkills } from "@/lib/skills-store";

export const dynamic = "force-dynamic";

export default function Home() {
  const skills = getAllSkills();

  return <SkillsDashboard initialSkills={skills} />;
}
