import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Pause, Play } from "lucide-react";
import { editorialImages } from "./visual-language";

const scenes = [
  { image: editorialImages.campus, label: "Research campus" },
  { image: editorialImages.hero, label: "Engineering research" },
  { image: editorialImages.community, label: "Research collaboration" },
];

export function ImmersiveHero() {
  const [active, setActive] = useState(0);
  const [requested, setRequested] = useState<number | null>(null);
  const [loadSecondary, setLoadSecondary] = useState(false);
  const [loaded, setLoaded] = useState<number[]>([]);
  const firstImage = useRef<HTMLImageElement>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const heroRef=useRef<HTMLElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    const syncVisible = () => setPageVisible(!document.hidden);
    sync();
    syncVisible();
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", syncVisible);
    const observer=typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry])=>setOnScreen(entry?.isIntersecting ?? false),{threshold:0.08}) : null;
    if(heroRef.current) observer?.observe(heroRef.current);
    return () => {media.removeEventListener("change", sync);document.removeEventListener("visibilitychange", syncVisible);observer?.disconnect();};
  }, []);
  useEffect(() => {
    if (firstImage.current?.complete && firstImage.current.naturalWidth) {
      setLoaded(previous => previous.includes(0) ? previous : [...previous, 0]);
      setLoadSecondary(true);
    }
  }, []);
  useEffect(() => {
    if (requested !== null && loaded.includes(requested)) {
      setActive(requested);
      setRequested(null);
    }
  }, [requested, loaded]);
  const stopped = paused || reduced || !onScreen || !pageVisible;
  useEffect(() => {
    if (stopped || loaded.length < scenes.length) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % scenes.length), 12000);
    return () => window.clearTimeout(timer);
  }, [stopped, active, loaded.length]);

  return (
    <section ref={heroRef} className="immersive-hero editorial-hero gallery-hero quiet-hero" data-paused={stopped} data-scene={active} aria-labelledby="alliance-hero-heading">
      <div className="immersive-art" aria-hidden="true">
        {scenes.map((scene, i) => (
          <img key={scene.image} className="immersive-scene editorial-scene" data-active={active === i}
            ref={i === 0 ? firstImage : undefined}
            src={i === 0 || loadSecondary || requested === i ? scene.image : undefined} alt="" width={1672} height={941}
            onLoad={() => { setLoaded(previous => previous.includes(i) ? previous : [...previous, i]); if(i === 0) setLoadSecondary(true); }}
            onError={() => { if(i === 0) setLoadSecondary(true); if(requested === i) setRequested(null); }}
            fetchPriority={i === 0 ? "high" : "low"} decoding="async" />
        ))}
      </div>
      <div className="immersive-shade" aria-hidden="true" />
      <div className="container gallery-hero-layout">
        <div className="gallery-hero-copy">
          <h1 id="alliance-hero-heading">Research without borders.</h1>
          <p>An international research and innovation network connecting researchers, engineers and institutions.</p>
          <div className="hero-actions">
            <Link to="/research" className="button gallery-button-white">Explore research</Link>
            <Link to="/contact" search={{enquiry:"Research Collaboration"}} className="button benchmark-hero-secondary">Collaborate with us</Link>
          </div>
        </div>
        <div className="quiet-hero-bottom">
          <div className="quiet-scene-controls" role="group" aria-label="Hero photography">
            {scenes.map((scene, i) => <button type="button" key={scene.label} className="quiet-scene-dot" data-active={i===active}
              onClick={() => { setRequested(loaded.includes(i) ? null : i); if(loaded.includes(i)) setActive(i); }} aria-label={scene.label} aria-pressed={i === active}><span/></button>)}
            {!reduced && <button className="quiet-pause" type="button" onClick={() => setPaused(!paused)}
              aria-pressed={paused} aria-label={paused ? "Resume background animation" : "Pause background animation"}>
              {paused ? <Play size={15}/> : <Pause size={15}/>}
            </button>}
          </div>
          <span className="art-credit">Illustrative imagery</span>
        </div>
      </div>
    </section>
  );
}
