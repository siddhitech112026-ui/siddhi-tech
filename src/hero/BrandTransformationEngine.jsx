import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { BrandScene } from "./BrandScene";
import { phases } from "./phases";
import { useEngine } from "./useEngine";
import "./brandTransformation.css";
export default function BrandTransformationEngine() {
  const root = useRef(null);
  const [compact, setCompact] = useState(false),
    [phase, setPhase] = useState(5),
    [playing, setPlaying] = useState(false),
    [announcement, announce] = useState("");
  useEffect(() => {
    const el = root.current;
    const measure = () => setCompact(el.clientWidth < 450);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const controller = useEngine(root, compact, setPhase, setPlaying);
  function select(i) {
    controller.current?.select(i);
    announce(phases[i].title + " selected. Playback paused.");
  }
  const current = phases[phase];
  return (
    <section
      className="bt-engine"
      ref={root}
      aria-label="Interactive Brand Transformation Engine"
      aria-describedby="bt-description"
    >
      <p className="bt-sr" id="bt-description">
        Watch forma., an illustrative interior design concept, develop from a
        name into an identity, website, campaign and supported digital brand.
        Choose a stage to inspect it.
      </p>
      <header className="bt-header">
        <span className="bt-studio">
          <i aria-hidden="true" />
          SIDDHI TECH / MOTION STUDIO
        </span>
        <span>Illustrative brand concept</span>
      </header>
      <div className="bt-phase">
        <div>
          <span className="bt-phase-index">
            {String(phase + 1).padStart(2, "0")} / 06
          </span>
          <h2>{current.title}</h2>
        </div>
        <p>{current.description}</p>
      </div>
      <div className="bt-stage">
        <div className="bt-camera">
          <BrandScene compact={compact} />
        </div>
      </div>
      <div className="bt-controls">
        <div className="bt-transport">
          <span>Brand transformation</span>
          <div>
            <button
              type="button"
              aria-label={
                playing ? "Pause transformation" : "Play transformation"
              }
              onClick={() => {
                controller.current?.toggle();
                announce(playing ? "Playback paused." : "Playback started.");
              }}
            >
              {playing ? <Pause /> : <Play />}
            </button>
            <button
              type="button"
              aria-label="Restart transformation"
              onClick={() => {
                controller.current?.restart();
                announce("Transformation restarted.");
              }}
            >
              <RotateCcw />
            </button>
          </div>
        </div>
        <div
          className="bt-stops"
          role="group"
          aria-label="Transformation stages"
        >
          {phases.map((p, i) => (
            <button
              key={p.label}
              aria-label={"Stage " + (i + 1) + ": " + p.label}
              aria-pressed={phase === i}
              onClick={() => select(i)}
            >
              <span className="bt-track">
                <i />
              </span>
              <b>{String(i + 1).padStart(2, "0")}</b>
              <span>{p.label}</span>
            </button>
          ))}
        </div>
      </div>
      <span className="bt-sr" role="status">
        {announcement}
      </span>
    </section>
  );
}
