import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiNodedotjs,
  SiMongodb,
  SiGit,
  SiGithub,
  SiCplusplus,
} from "react-icons/si";
import { TbSql } from "react-icons/tb";
import {
  LuBrainCircuit,
  LuScanSearch,
  LuCrosshair,
  LuSparkles,
  LuNotebookPen,
  LuUsers,
  LuRuler,
  LuTarget,
  LuSigma,
  LuThermometer,
  LuZap,
  LuCpu,
  LuEye,
  LuChartLine,
} from "react-icons/lu";

/** Skill logos + brand colours. Keys match `icon` in data/profile.ts. */
export const skillIcons: Record<string, { Icon: IconType; color: string }> = {
  react: { Icon: SiReact, color: "#61DAFB" },
  nextjs: { Icon: SiNextdotjs, color: "#FFFFFF" },
  angular: { Icon: SiAngular, color: "#F0365A" },
  html: { Icon: SiHtml5, color: "#E34F26" },
  css: { Icon: SiCss, color: "#8B5CF6" },
  javascript: { Icon: SiJavascript, color: "#F7DF1E" },
  nodejs: { Icon: SiNodedotjs, color: "#5FA04E" },
  sql: { Icon: TbSql, color: "#4FA3E0" },
  mongodb: { Icon: SiMongodb, color: "#47A248" },
  git: { Icon: SiGit, color: "#F05032" },
  github: { Icon: SiGithub, color: "#FFFFFF" },
  cplusplus: { Icon: SiCplusplus, color: "#659AD2" },
  ai: { Icon: LuBrainCircuit, color: "#A78BFA" },
  detail: { Icon: LuScanSearch, color: "#FF7A59" },
  accuracy: { Icon: LuCrosshair, color: "#FF7A59" },
  problem: { Icon: LuSparkles, color: "#FF7A59" },
  records: { Icon: LuNotebookPen, color: "#FF7A59" },
  team: { Icon: LuUsers, color: "#FF7A59" },
};

/** Icons for the physics knowledge cards. */
export const physicsIcons: Record<string, IconType> = {
  ruler: LuRuler,
  target: LuTarget,
  sigma: LuSigma,
  thermometer: LuThermometer,
  zap: LuZap,
  cpu: LuCpu,
  eye: LuEye,
  chart: LuChartLine,
};
