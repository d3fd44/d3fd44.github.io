import { useState } from "react";

import { SectionNav } from "@/components/section-nav";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Welcome } from "@/components/welcome";
import type { PortfolioSectionId } from "@/data/sections";

function App() {
  // Single source of truth for which section is active in the viewport so `SectionNav`
  // and `SoftAurora`'s 3-color GPU palette always stay in sync across natural scrolling.
  const [activeSectionId, setActiveSectionId] = useState<PortfolioSectionId>("welcome");

  return (
    <>
      <SmoothScroll />
      <SectionNav onActiveSectionChange={setActiveSectionId} />
      <main>
        <Welcome activeSectionId={activeSectionId} />
      </main>
    </>
  );
}

export default App;
