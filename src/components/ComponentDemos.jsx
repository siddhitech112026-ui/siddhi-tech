import { TwinOrbit } from "./loading-ui/twin-orbit";
import { useSearchParams } from "react-router-dom";
import AnimatedTestimonialsDemo from "./animated-testimonials-demo";
import FloatingNavDemo from "./floating-navbar-demo";
import NavbarDemo from "./navbar-menu-demo";
import TabsDemo from "./tabs-demo";
import TextGenerateEffectDemo from "./text-generate-effect-demo";

function TwinOrbitDemo() { return <TwinOrbit className="size-4.5" />; }
const demos = {
  orbit: TwinOrbitDemo,
  testimonials: AnimatedTestimonialsDemo,
  floating: FloatingNavDemo,
  navbar: NavbarDemo,
  tabs: TabsDemo,
  text: TextGenerateEffectDemo,
};
export default function ComponentDemos() {
  const [params] = useSearchParams();
  const selected = params.get("demo") || "tabs";
  const Demo = demos[selected] || TabsDemo;
  return (
    <div className="wrap section">
      <h1>Component demos</h1>
      <p>Example content supplied with the components.</p>
      <nav aria-label="Component demos" className="flex flex-wrap gap-4 my-8">
        {Object.keys(demos).map(name => <a key={name} href={"/ui-demo?demo=" + name}>{name}</a>)}
      </nav>
      <Demo />
    </div>
  );
}
