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
  nextjs: { Icon: SiNextdotjs, color: "#111827" },
  angular: { Icon: SiAngular, color: "#F0365A" },
  html: { Icon: SiHtml5, color: "#E34F26" },
  css: { Icon: SiCss, color: "#8B5CF6" },
  javascript: { Icon: SiJavascript, color: "#E0B400" },
  nodejs: { Icon: SiNodedotjs, color: "#5FA04E" },
  sql: { Icon: TbSql, color: "#4FA3E0" },
  mongodb: { Icon: SiMongodb, color: "#47A248" },
  git: { Icon: SiGit, color: "#F05032" },
  github: { Icon: SiGithub, color: "#111827" },
  cplusplus: { Icon: SiCplusplus, color: "#659AD2" },
  ai: { Icon: LuBrainCircuit, color: "#A78BFA" },
  detail: { Icon: LuScanSearch, color: "#7C3AED" },
  accuracy: { Icon: LuCrosshair, color: "#7C3AED" },
  problem: { Icon: LuSparkles, color: "#7C3AED" },
  records: { Icon: LuNotebookPen, color: "#7C3AED" },
  team: { Icon: LuUsers, color: "#7C3AED" },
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
