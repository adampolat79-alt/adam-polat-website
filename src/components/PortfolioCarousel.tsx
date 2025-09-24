import { useEffect, useMemo, useState, useRef, useCallback } from "react";
import { Play, SkipForward, SkipBack, Pause } from "lucide-react";

/* ==========================================================
   ENHANCED 3D RING CAROUSEL WITH SCROLL ANIMATIONS
   - Advanced scroll-triggered animations
   - Enhanced text effects and micro-interactions
   - Improved UX with better visual feedback
   ========================================================== */

// Helper: clamp angle to [-180, 180] for comparisons
const normDeg = (d: number) => ((d + 180) % 360 + 360) % 360 - 180;

const items = [
  { id: 1, title: "Showreel – 2025" },
  { id: 2, title: "Client Cut – Brand A" },
  { id: 3, title: "Gaming Edit – Montage" },
  { id: 4, title: "UGC – Campaign" },
  { id: 5, title: "Short‑form – Viral" },
  { id: 6, title: "Product – Cinematic" },
  { id: 7, title: "Docu Mini" },
  { id: 8, title: "Comedy Cut" },
];

interface ScrollRevealHook {
  ref: React.RefObject<HTMLDivElement>;
  isVisible: boolean;
}

// Enhanced scroll reveal hook
const useScrollReveal = (threshold = 0.1): ScrollRevealHook => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
};

// Mouse tracking for enhanced interactivity
const useMouseTracking = () => {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 100;
      const y = (e.clientY / window.innerHeight - 0.5) * 100;
      document.documentElement.style.setProperty("--mouse-x", `${x}px`);
      document.documentElement.style.setProperty("--mouse-y", `${y}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
};

export default function PortfolioCarousel() {
  // We rotate by RING SLOTS (not item index). Item shown = slot % n.
  const [slot, setSlot] = useState(0);
  const n = items.length;
  const visibleSlots = 16; // fixed ring resolution for spacing
  const step = 360 / visibleSlots; // per-slot angle in degrees

  const headerReveal = useScrollReveal();
  const heroReveal = useScrollReveal();
  const carouselReveal = useScrollReveal();

  useMouseTracking();

  // Enhanced scroll tracking
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      document.documentElement.style.setProperty("--scroll", String(y));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keyboard nav
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setSlot((s) => (s + 2) % visibleSlots);
      if (e.key === "ArrowLeft") setSlot((s) => (s - 2 + visibleSlots) % visibleSlots);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visibleSlots]);

  return (
    <div className="min-h-screen w-full text-foreground relative overflow-x-hidden">
      <BackdropAnimation />
      <StyleTokens />

      {/* Enhanced Header */}
      <header 
        ref={headerReveal.ref}
        className={`max-w-7xl mx-auto px-6 pt-8 flex items-center justify-between transition-all duration-700 ${
          headerReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="text-xl tracking-widest font-black gradient-text text-shimmer">
            Adam&nbsp;Polat
          </span>
          <span className="text-xs text-muted-foreground animate-fade-in" style={{ animationDelay: '0.3s' }}>
            Portfolio
          </span>
        </div>
        <div className="flex items-center gap-3">
          <ShinyPill variant="outline" className="animate-slide-in-right" style={{ animationDelay: '0.4s' }}>
            Contact
          </ShinyPill>
          <ShinyPill className="animate-slide-in-right" style={{ animationDelay: '0.5s' }}>
            Download CV
          </ShinyPill>
        </div>
      </header>

      {/* Enhanced Hero */}
      <section 
        ref={heroReveal.ref}
        className="relative max-w-5xl mx-auto px-6 text-center mt-12"
      >
        <div className={`hero-wrap transition-all duration-1000 ${
          heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h1 className="hero-title">
            <span className={`reveal-up d0 text-glow ${heroReveal.isVisible ? 'animate' : ''}`}>
              No fluff.
            </span>
            <span className={`reveal-up d1 gradient-text animate-text-shimmer ${heroReveal.isVisible ? 'animate' : ''}`}>
              Just results.
            </span>
          </h1>
          <p className={`hero-sub reveal-up d2 text-muted-foreground ${heroReveal.isVisible ? 'animate' : ''}`}>
            High‑impact edits that convert. Tap to spin the ring.
          </p>
          <div className={`mt-6 flex items-center justify-center gap-3 reveal-up d3 ${heroReveal.isVisible ? 'animate' : ''}`}>
            <ShinyPill 
              onClick={() => setSlot((s) => (s + 2) % visibleSlots)}
              className="hover-glow"
            >
              Prev
            </ShinyPill>
            <ShinyPill 
              onClick={() => setSlot((s) => (s - 2 + visibleSlots) % visibleSlots)}
              className="hover-glow"
            >
              Next
            </ShinyPill>
          </div>
        </div>
      </section>

      {/* Enhanced RING — cards orbit an ellipse; bottom card is active */}
      <section 
        ref={carouselReveal.ref}
        className={`relative mt-12 md:mt-16 transition-all duration-1000 ${
          carouselReveal.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <div className="mx-auto w-full max-w-7xl px-6">
          <OrbitRing slot={slot} setSlot={setSlot} n={n} visibleSlots={visibleSlots} step={step} />
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="max-w-7xl mx-auto px-6 pt-16 pb-32 text-center text-muted-foreground animate-fade-in" style={{ animationDelay: '1s' }}>
        <p>© {new Date().getFullYear()} Adam Polat. Professional video editing portfolio.</p>
      </footer>
    </div>
  );
}

function OrbitRing({ slot, setSlot, n, visibleSlots, step }: { slot: number; setSlot: (s: number) => void; n: number; visibleSlots: number; step: number }) {
  // Geometry — SMALLER ring + pushed back look
  const rx = 380; // horizontal radius (px) — slightly larger for 8 items
  const ry = 220; // vertical radius (px) — slightly larger for 8 items
  const centerYOffset = 80; // bottom-centre positioning
  const ringScale = 0.92; // pull the whole ring "back" a touch

  // rotation so the current slot sits at theta = 90° (bottom)
  const rotation = 90 - (slot % visibleSlots) * step; // degrees

  // Precompute metrics for render (even spacing via visibleSlots)
  const cards = useMemo(() => {
    return Array.from({ length: visibleSlots }, (_, s) => {
      const thetaDeg = s * step + rotation; // degrees
      const theta = (thetaDeg * Math.PI) / 180;
      const x = rx * Math.cos(theta);
      const y = ry * Math.sin(theta); // y>0 downwards

      // depth factor based on y position: bottom=1, top=0
      const depth = (y / ry + 1) / 2; // 0..1
      const scale = ringScale * (0.55 + depth * 0.65); // 0.55..1.2 (feels further back)
      const opacity = 0.35 + depth * 0.65; // 0.35..1
      const z = Math.round(depth * 1000);
      const active = s === (slot % visibleSlots + visibleSlots) % visibleSlots;
      const itemIdx = Math.floor((s * n) / visibleSlots);

      return { s, itemIdx, x, y, depth, scale, opacity, z, active };
    });
  }, [visibleSlots, rotation, rx, ry, step, slot, n, ringScale]);

  return (
    <div className="relative h-[640px] md:h-[700px] flex items-center justify-center">
      <div className="relative w-full h-full">
        {cards.filter((c) => c.s % 2 === 0).map((c) => (
          <div
            key={c.s}
            className="absolute left-1/2 top-1/2 will-change-transform cursor-pointer"
            style={{
              transform: `translate(calc(-50% + ${c.x}px), calc(-50% + ${centerYOffset + c.y}px)) scale(${c.scale})`,
              transition: "all 700ms cubic-bezier(.22,.61,.36,1)",
              opacity: c.opacity,
              zIndex: 100 + c.z,
            }}
            onClick={(e) => {
              e.preventDefault();
              setSlot(c.s);
            }}
            aria-current={c.active}
          >
            <VideoCard title={items[c.itemIdx].title} active={c.active} />
          </div>
        ))}
      </div>
    </div>
  );
}

function VideoCard({ title, active }: { title: string; active?: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const sizeCls = active ? "w-[240px] md:w-[300px]" : "w-[150px] md:w-[200px]";
  
  return (
    <div className={sizeCls}>
      <div className={active ? "frame-retro animate-glow-pulse" : "frame-base"}>
        <div className={active ? "frame-retro-inner" : "frame-base-inner"}>
          {/* video placeholder with proper hover */}
          <div className="aspect-[9/16] bg-muted/90 backdrop-blur-sm border border-border/50 rounded-lg flex items-center justify-center text-muted-foreground transition-all duration-300 hover:bg-muted/70 hover:border-brand/30">
            <span className="text-sm opacity-60">Video Placeholder</span>
          </div>
        </div>
      </div>

      {/* Enhanced player controls */}
      <div className="mt-3 px-2">
        <div className="h-[2px] bg-muted/60 rounded-full relative">
          <div 
            className="h-[2px] bg-gradient-to-r from-brand to-brand-2 rounded-full transition-all duration-500" 
            style={{ width: isPlaying ? "0%" : "0%" }} 
          />
          <div 
            className="absolute -top-[3px] h-2 w-2 rounded-full bg-brand shadow-glow transition-all duration-500" 
            style={{ left: isPlaying ? "0%" : "0%" }}
          />
        </div>
        <div className="mt-3 flex items-center justify-center text-foreground/80">
          <div className="flex items-center gap-2">
            <button className="icon-ghost" 
              onClick={(e) => {
                e.stopPropagation();
              }}
              aria-label="Previous">
              <SkipBack className="h-4 w-4"/>
            </button>
            <button className="btn-retro btn-circle btn-circle-lg hover-glow" 
              onClick={(e) => {
                e.stopPropagation();
                setIsPlaying(!isPlaying);
              }}
              aria-label={isPlaying ? "Pause" : "Play"}>
              {isPlaying ? <Pause className="h-5 w-5"/> : <Play className="h-5 w-5"/>}
            </button>
            <button className="icon-ghost" 
              onClick={(e) => {
                e.stopPropagation();
              }}
              aria-label="Skip">
              <SkipForward className="h-4 w-4"/>
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced title */}
      <div className="mt-3 text-center text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 px-2">
        {title}
      </div>
    </div>
  );
}

function ShinyPill({ children, onClick, variant = "solid", className = "", style = {} }: { 
  children: any; 
  onClick?: () => void; 
  variant?: "solid" | "outline"; 
  className?: string;
  style?: React.CSSProperties;
}) {
  const cls = variant === "outline" ? "btn-retro outline" : "btn-retro";
  return (
    <button onClick={onClick} className={`${cls} ${className}`} style={style}>
      {children}
    </button>
  );
}

function StyleTokens() {
  return (
    <style>{`
      /* Enhanced Button System */
      .btn-retro {
        border-radius: 9999px;
        padding: 10px 20px;
        font-weight: 600;
        color: hsl(var(--on-brand));
        background: var(--gradient-retro);
        box-shadow: var(--shadow-retro);
        border: 1px solid hsl(var(--brand-2) / 0.55);
        position: relative;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        isolation: isolate;
      }
      
      .btn-retro::before {
        content: "";
        position: absolute;
        inset: 4px 6px 55% 6px;
        border-radius: 9999px;
        background: linear-gradient(180deg, hsl(0 0% 100% / 0.55), hsl(0 0% 100% / 0.15) 60%, transparent);
        pointer-events: none;
        mix-blend-mode: screen;
      }
      
      .btn-retro:hover {
        filter: saturate(1.06) brightness(1.03);
        transform: translateY(-2px);
        box-shadow: var(--shadow-retro), var(--shadow-glow);
      }
      
      .btn-retro:active {
        transform: translateY(0);
      }
      
      .btn-retro.outline {
        background: transparent;
        color: hsl(var(--on-brand));
        border: 1px solid hsl(var(--brand) / 0.6);
        box-shadow: inset 0 1px 0 hsl(0 0% 100% / 0.25), 0 8px 20px hsl(var(--brand) / 0.15);
      }
      
      .btn-retro.outline::before {
        display: none;
      }

      /* Enhanced Frame System */
      .frame-retro {
        padding: 2px;
        border-radius: 28px;
        background: var(--gradient-retro);
        box-shadow: var(--shadow-card);
      }
      
      .frame-retro-inner {
        border-radius: 26px;
        overflow: hidden;
        background: hsl(var(--background));
        border: 1px solid hsl(var(--brand) / 0.45);
      }
      
      .frame-base {
        border-radius: 28px;
        padding: 2px;
        background: linear-gradient(180deg, hsl(0 0% 100% / 0.4) 0%, hsl(0 0% 100% / 0.2) 6%, transparent 12%), 
                    linear-gradient(180deg, hsl(var(--muted)) 12%, hsl(var(--border)) 58%, hsl(var(--muted)) 92%);
        box-shadow: inset 0 1px 0 hsl(0 0% 100% / 0.4), 0 10px 40px rgba(0, 0, 0, 0.35);
        transition: all 0.3s ease;
      }
      
      .frame-base-inner {
        border-radius: 26px;
        overflow: hidden;
        background: hsl(var(--background));
        border: 1px solid hsl(var(--border));
        position: relative;
      }

      /* Button Circle Styles */
      .btn-circle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border-radius: 9999px;
        padding: 0;
      }
      
      .btn-circle-lg {
        width: 48px;
        height: 48px;
      }
      
      .btn-retro.btn-circle::before {
        content: "";
        position: absolute;
        inset: 4px 4px 55% 4px;
        border-radius: 9999px;
        background: linear-gradient(180deg, hsl(0 0% 100% / 0.55), hsl(0 0% 100% / 0.15) 60%, transparent);
        pointer-events: none;
        mix-blend-mode: screen;
      }

      /* Icon Ghost Styles */
      .icon-ghost {
        background: none;
        border: 0;
        padding: 6px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: hsl(var(--brand-3));
        opacity: 0.95;
        transition: all 0.2s ease;
        position: relative;
      }
      
      .icon-ghost:hover {
        color: hsl(var(--brand-2));
        transform: translateY(-1px);
      }
      
      .icon-ghost:active {
        transform: translateY(0);
      }

      /* Enhanced Typography */
      .hero-title {
        font-size: clamp(36px, 6vw, 72px);
        font-weight: 800;
        line-height: 1.05;
      }
      
      .hero-title > span {
        display: block;
      }
      
      .hero-title > span + span {
        margin-top: 0.25em;
      }
      
      .hero-sub {
        color: hsl(var(--muted-foreground));
        margin-top: 0.75rem;
        font-size: 1.125rem;
      }

      /* Enhanced Reveal Animation */
      .reveal-up {
        opacity: 0;
        transform: translateY(16px);
        transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      }
      
      .reveal-up.animate {
        opacity: 1;
        transform: translateY(0);
      }
      
      .reveal-up.d0.animate { transition-delay: 0.0s; }
      .reveal-up.d1.animate { transition-delay: 0.1s; }
      .reveal-up.d2.animate { transition-delay: 0.2s; }
      .reveal-up.d3.animate { transition-delay: 0.3s; }

      /* Text Shimmer Effect */
      .text-shimmer {
        background-size: 200% 100%;
        animation: text-shimmer 3s ease-in-out infinite;
      }

      /* Backdrop Animation */
      .backdrop-glow {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        pointer-events: none;
        background: 
          radial-gradient(circle at 20% 30%, hsl(var(--brand) / 0.03) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, hsl(var(--brand-2) / 0.02) 0%, transparent 50%),
          radial-gradient(circle at 40% 80%, hsl(var(--brand-3) / 0.02) 0%, transparent 50%);
        opacity: 0;
        transition: opacity 1s ease;
      }
      
      .backdrop-glow.active {
        opacity: 1;
      }
    `}</style>
  );
}

function BackdropAnimation() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className={`backdrop-glow ${scrollY > 100 ? 'active' : ''}`}
      style={{
        transform: `translateY(${scrollY * 0.1}px)`,
      }}
    />
  );
}