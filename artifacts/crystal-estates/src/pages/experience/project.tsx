import { ExperienceDetail } from "@/components/experience-detail";
import { PROJECTS } from "@/lib/experience-data";

export function CrystalManorPage() {
  return <ExperienceDetail project={PROJECTS["crystal-manor"]} />;
}
export function SummersPage() {
  return <ExperienceDetail project={PROJECTS["summers-orchid-nirvana"]} />;
}
export function DivineSerenityPage() {
  return <ExperienceDetail project={PROJECTS["divine-serenity"]} />;
}
export function ClancyGlobalPage() {
  return <ExperienceDetail project={PROJECTS["clancy-global"]} />;
}
export function AltDrxPage() {
  return <ExperienceDetail project={PROJECTS["alt-drx"]} />;
}
