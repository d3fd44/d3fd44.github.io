import { SectionNav } from "@/components/section-nav";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Welcome } from "@/components/welcome";

function App() {
  return (
    <>
      <SmoothScroll />
      <SectionNav />
      <main>
        <Welcome />
      </main>
    </>
  );
}

export default App;
