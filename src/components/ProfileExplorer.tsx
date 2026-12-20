"use client";

import { useState } from "react";
import type { FocusArea } from "@/data/profile";
import { FocusBar } from "./FocusBar";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsSection } from "./SkillsSection";

/**
 * Mantém o estado do alternador de foco compartilhado entre
 * a barra de seleção, a matriz de competências e os projetos.
 */
export function ProfileExplorer() {
  const [focus, setFocus] = useState<FocusArea>("overview");

  return (
    <>
      <FocusBar focus={focus} onChange={setFocus} />
      <SkillsSection focus={focus} />
      <ProjectsSection focus={focus} />
    </>
  );
}
