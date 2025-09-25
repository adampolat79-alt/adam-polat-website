import { useEffect, useMemo, useState, useRef, useCallback } from "react";
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle } from "lucide-react";

/* ==========================================================
   ENHANCED 3D RING CAROUSEL WITH SCROLL ANIMATIONS
   - Advanced scroll-triggered animations
   - Enhanced text effects and micro-interactions
   - Improved UX with better visual feedback
   ========================================================== */

// Helper: clamp angle to [-180, 180] for comparisons
const normDeg = (d: number) => ((d + 180) % 360 + 360) % 360 - 180;

const items = [
  { 
    id: 1,
    type: "video",
    src: "/videos/photoshoot closeups.mp4",
    thumbnail: "/thumbnails/1.png"
  },
  { 
    id: 2,
    type: "video",
    src: "/videos/ocean blue velvet montage (1).mp4",
    thumbnail: "/thumbnails/2.png"
  },
  { 
    id: 3,
    type: "video",
    src: "/videos/IMG_0393_2 (3).mp4",
    thumbnail: "/thumbnails/3.png"
  },
  { 
    id: 4,
    type: "video",
    src: "/videos/Cinema updated (1).mp4",
    thumbnail: "/thumbnails/4.png"
  },
  { 
    id: 5,
    type: "image",
    src: "/images/8.png"
  },
  { 
    id: 6,
    type: "image",
    src: "/images/11.png"
  },
  { 
    id: 7,
    type: "image",
    src: "/images/6.png"
  },
  { 
    id: 8,
    type: "image",
    src: "/images/5.png"
  },
  { 
    id: 9,
    type: "image",
    src: "/images/7.png"
  },
  { 
    id: 10,
    type: "image",
    src: "/images/10.png"
  },
  { 
    id: 11,
    type: "image",
    src: "/images/9.png"
  },
  { 
    id: 12,
    type: "image",
    src: "/images/15.png"
  },
  { 
    id: 13,
    type: "image",
    src: "/images/IMG_0817.png"
  },
  { 
    id: 14,
    type: "image",
    src: "/images/13.png"
  },
  { 
    id: 15,
    type: "image",
    src: "/images/14.png"
  },
  { 
    id: 16,
    type: "image",
    src: "/images/IMG_0820.png"
  },
  { 
    id: 17,
    type: "image",
    src: "/images/12.png"
  },
  { 
    id: 18,
    type: "image",
    src: "/images/IMG_0819.png"
  },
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

// Project information mapping (corrected for slot 0 = item 1)
const getProjectInfo = (id: number) => {
  const projectData = {
    1: {
      title: "Ad Creative — Fashion (Paid)",
      role: "Editor (Premiere Pro)",
      note: "Cut from campaign shoot; hook-first pacing for Meta/Reels variants.",
      technologies: ["Premiere Pro", "Meta Ads"]
    },
    2: {
      title: "Reels/Paid Variant — Fashion",
      role: "Editor",
      note: "Alternative cut for organic + paid testing; optimized open + first 3s.",
      technologies: ["Premiere Pro", "Meta Reels"]
    },
    3: {
      title: "Multi-Product Edit — DTC",
      role: "Editor (Premiere Pro / some CapCut)",
      note: "Applied proven niche format; structured for repeatable watch-through.",
      technologies: ["Premiere Pro", "CapCut"]
    },
    4: {
      title: "Cinematic Story Cut — IG Formats",
      role: "Editor",
      note: "Story/Feed versions; light motion + color tuned to brand palette.",
      technologies: ["Premiere Pro", "Instagram"]
    },
    5: {
      title: "Carousel Set — Organic & Paid",
      role: "Designer (Canva, Photoshop)",
      note: "Layout, retouch, type hierarchy; repurposed into ad variants.",
      technologies: ["Canva", "Photoshop"]
    },
    6: {
      title: "Carousel Set — Organic & Paid",
      role: "Designer (Canva, Photoshop)",
      note: "Layout, retouch, type hierarchy; repurposed into ad variants.",
      technologies: ["Canva", "Photoshop"]
    },
    7: {
      title: "Carousel Set — Organic & Paid",
      role: "Designer (Canva, Photoshop)",
      note: "Layout, retouch, type hierarchy; repurposed into ad variants.",
      technologies: ["Canva", "Photoshop"]
    },
    8: {
      title: "Carousel Set — Organic & Paid",
      role: "Designer (Canva, Photoshop)",
      note: "Layout, retouch, type hierarchy; repurposed into ad variants.",
      technologies: ["Canva", "Photoshop"]
    },
    9: {
      title: "Carousel Set — Organic & Paid",
      role: "Designer (Canva, Photoshop)",
      note: "Layout, retouch, type hierarchy; repurposed into ad variants.",
      technologies: ["Canva", "Photoshop"]
    },
    10: {
      title: "Carousel Set — Organic & Paid",
      role: "Designer (Canva, Photoshop)",
      note: "Layout, retouch, type hierarchy; repurposed into ad variants.",
      technologies: ["Canva", "Photoshop"]
    },
    11: {
      title: "Carousel Set — Organic & Paid",
      role: "Designer (Canva, Photoshop)",
      note: "Layout, retouch, type hierarchy; repurposed into ad variants.",
      technologies: ["Canva", "Photoshop"]
    },
    12: {
      title: "Shoot Plan & Creative Deck",
      role: "Strategy & Ops (Notion)",
      note: "Format benchmarks, shot list, hooks/scripts, gear + on-day checklist.",
      technologies: ["Notion", "Strategy"]
    },
    13: {
      title: "Viral Reel — Personal Project",
      role: "Creator/Editor",
      note: "Cross-region format adaptation; screenshot shows outcome. (Personal analytics.)",
      technologies: ["Premiere Pro", "Analytics"]
    },
    14: {
      title: "YouTube Short — Growth Spike",
      role: "Creator/Editor",
      note: "Single-asset lift; screenshot shows impact. (Personal analytics.)",
      technologies: ["Premiere Pro", "YouTube"]
    },
    15: {
      title: "TikTok Narrative Cut",
      role: "Creator/Editor",
      note: "Simple, broad-audience scripting; clean visual beats. (Personal analytics.)",
      technologies: ["Premiere Pro", "TikTok"]
    },
    16: {
      title: "YouTube Short — Repeatable Format",
      role: "Creator/Editor",
      note: "Re-applied winning structure; emphasis on first-second motion cue.",
      technologies: ["Premiere Pro", "YouTube"]
    },
    17: {
      title: "TikTok — Cross-Region Outlier",
      role: "Creator/Editor",
      note: "Language-free, visual storytelling adapted to new market. (Personal analytics.)",
      technologies: ["Premiere Pro", "TikTok"]
    },
    18: {
      title: "TikTok — Cross-Region Outlier",
      role: "Creator/Editor",
      note: "Language-free, visual storytelling adapted to new market. (Personal analytics.)",
      technologies: ["Premiere Pro", "TikTok"]
    }
  };
  
  return projectData[id] || {
    title: "Project Details",
    role: "Editor",
    note: "Project information coming soon.",
    technologies: ["Premiere Pro"]
  };
};

export default function PortfolioCarousel() {
  // We rotate by RING SLOTS (not item index). Item shown = slot % n.
  const [slot, setSlot] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const n = items.length; // 18 items
  const visibleSlots = 18; // exactly 18 slots for perfect ring
  const step = 360 / visibleSlots; // 20 degrees per slot

  // Touch/swipe state for mobile
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [isSwipeAnimating, setIsSwipeAnimating] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState('left'); // 'left' or 'right'
  const touchRef = useRef(null);

  // Mobile swipe detection
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      setSwipeDirection('left');
      setIsSwipeAnimating(true);
      setSlot((s) => (s + 1) % visibleSlots);
      setTimeout(() => setIsSwipeAnimating(false), 300);
    }
    if (isRightSwipe) {
      setSwipeDirection('right');
      setIsSwipeAnimating(true);
      setSlot((s) => (s - 1 + visibleSlots) % visibleSlots);
      setTimeout(() => setIsSwipeAnimating(false), 300);
    }
  };

  const headerReveal = useScrollReveal();
  const heroReveal = useScrollReveal();
  const carouselReveal = useScrollReveal();

  // Control functions
  // Desktop button handlers (for OrbitRing)
  const handlePrevious = () => {
    console.log('Previous clicked');
    // Previous should move RIGHT in the ring (slot + 1) - matches desktop Prev button
    setSlot(prevSlot => {
      const newSlot = (prevSlot + 1) % visibleSlots;
      console.log('Previous: moving from', prevSlot, 'to', newSlot);
      return newSlot;
    });
  };

  const handleNext = () => {
    console.log('Next clicked');
    // Next should move LEFT in the ring (slot - 1) - matches desktop Next button
    setSlot(prevSlot => {
      const newSlot = (prevSlot - 1 + visibleSlots) % visibleSlots;
      console.log('Next: moving from', prevSlot, 'to', newSlot);
      return newSlot;
    });
  };

  // Mobile button handlers (opposite behavior for mobile)
  const handleMobilePrevious = () => {
    console.log('Mobile Previous clicked');
    // Trigger swipe animation with left direction
    setSwipeDirection('left');
    setIsSwipeAnimating(true);
    // Mobile Previous should move LEFT in the ring (slot - 1)
    setSlot(prevSlot => {
      const newSlot = (prevSlot - 1 + visibleSlots) % visibleSlots;
      console.log('Mobile Previous: moving from', prevSlot, 'to', newSlot);
      return newSlot;
    });
    // Reset animation after 300ms
    setTimeout(() => setIsSwipeAnimating(false), 300);
  };

  const handleMobileNext = () => {
    console.log('Mobile Next clicked');
    // Trigger swipe animation with right direction
    setSwipeDirection('right');
    setIsSwipeAnimating(true);
    // Mobile Next should move RIGHT in the ring (slot + 1)
    setSlot(prevSlot => {
      const newSlot = (prevSlot + 1) % visibleSlots;
      console.log('Mobile Next: moving from', prevSlot, 'to', newSlot);
      return newSlot;
    });
    // Reset animation after 300ms
    setTimeout(() => setIsSwipeAnimating(false), 300);
  };

  const handleShuffle = () => {
    const randomSlot = Math.floor(Math.random() * visibleSlots);
    setSlot(randomSlot);
  };

  // Touch/swipe handlers for mobile
  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      // Swipe left = next (move left in ring)
      handleNext();
    }
    if (isRightSwipe) {
      // Swipe right = previous (move right in ring)
      handlePrevious();
    }
  };

  // Mobile-specific: get the current item based on slot
  const currentItem = items[slot % n];

  const handleItemClick = (item) => {
    setSelectedItem(item);
    setSidebarOpen(true);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
    setSelectedItem(null);
  };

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
      if (e.key === "ArrowRight") setSlot((s) => (s - 1 + visibleSlots) % visibleSlots);
      if (e.key === "ArrowLeft") setSlot((s) => (s + 1) % visibleSlots);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visibleSlots]);

  return (
    <div className="min-h-screen w-full text-foreground relative overflow-x-hidden bg-animated">
      <StyleTokens />

      {/* Enhanced Header */}
      <header 
        ref={headerReveal.ref}
        className={`max-w-7xl mx-auto px-6 pt-4 md:pt-8 flex items-center justify-between transition-all duration-700 mobile-header ${
          headerReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="relative group cursor-pointer">
            <img 
              src="/logo.png" 
              alt="Adam Polat Logo" 
              className="h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              style={{
                filter: 'brightness(0) saturate(100%) invert(100%)'
              }}
              onError={(e) => {
                console.log('Logo failed to load');
                e.currentTarget.style.display = 'none';
              }}
              onLoad={() => {
                console.log('Logo loaded successfully');
              }}
            />
            <div 
              className="absolute inset-0 h-10 w-auto transition-transform duration-200 group-hover:scale-105"
              style={{
                background: 'linear-gradient(180deg, #ffffff, #c9e7ff 45%, #7cc1ff, #3b82f6)',
                WebkitMask: 'url(/logo.png) no-repeat center/contain',
                mask: 'url(/logo.png) no-repeat center/contain',
                WebkitMaskSize: 'contain',
                maskSize: 'contain'
              }}
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a href="mailto:adam-polat@outlook.com">
          <ShinyPill variant="outline" className="animate-slide-in-right" style={{ animationDelay: '0.4s' }}>
            Contact
          </ShinyPill>
          </a>
          <a href="/Adam_Polat_Resume.pdf" target="_blank" rel="noopener noreferrer">
          <ShinyPill className="animate-slide-in-right" style={{ animationDelay: '0.5s' }}>
            Download CV
          </ShinyPill>
          </a>
        </div>
      </header>

      {/* Enhanced Hero */}
      <section 
        ref={heroReveal.ref}
        className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center mt-0 sm:mt-8 mobile-hero-section"
      >
        <div className={`hero-wrap transition-all duration-1000 ${
          heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h1 className="hero-title text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-2 md:mb-4 mobile-hero-title">
            <span className={`reveal-up d0 text-glow ${heroReveal.isVisible ? 'animate' : ''}`}>
              No fluff.
            </span>
            <span 
              className={`reveal-up d1 gradient-text ${heroReveal.isVisible ? 'animate' : ''}`}
              style={{
                animation: 'pulse 2s ease-in-out infinite',
                color: '#7cc1ff'
              }}
            >
              Just results.
            </span>
          </h1>
          <p className={`text-base sm:text-lg md:text-xl max-w-2xl mx-auto reveal-up d2 text-muted-foreground mobile-hero-subtitle ${heroReveal.isVisible ? 'animate' : ''}`}>
            High‑impact content that converts. <span className="md:hidden">Start swiping.</span><span className="hidden md:inline">Tap to spin the ring.</span>
          </p>
          <div className={`mt-2 sm:mt-6 mb-3 sm:mb-8 flex items-center justify-center gap-2 sm:gap-3 reveal-up d3 mobile-button-container ${heroReveal.isVisible ? 'animate' : ''}`}>
            <ShinyPill 
              onClick={() => setSlot((s) => (s + 1) % visibleSlots)}
              className="hover-glow"
            >
              Prev
            </ShinyPill>
            <ShinyPill 
              onClick={() => setSlot((s) => (s - 1 + visibleSlots) % visibleSlots)}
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
        className={`relative mt-0 md:mt-20 transition-all duration-1000 ${
          carouselReveal.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <div className="mx-auto w-full max-w-7xl px-6">
          {/* Desktop: Ring carousel */}
          <div className="hidden md:block">
            <OrbitRing 
            slot={slot} 
            setSlot={setSlot} 
            n={n} 
            visibleSlots={visibleSlots} 
            step={step}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onShuffle={handleShuffle}
            onItemClick={handleItemClick}
          />
          </div>
          
          {/* Mobile: Single card with swipe */}
          <div 
            className="mobile-ring-container md:hidden relative flex flex-col items-center justify-start"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div className={`transition-transform duration-200 ${isSwipeAnimating ? 'scale-95' : 'scale-100'}`}>
              <MobileCard 
                item={currentItem}
                onPrevious={handleMobilePrevious}
                onNext={handleMobileNext}
                onShuffle={handleShuffle}
                onItemClick={handleItemClick}
              />
            </div>
            
            {/* Mobile Progress Indicator */}
            <div className="flex justify-center mt-6 space-x-2">
              {Array.from({ length: n }, (_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === slot % n 
                      ? 'bg-gradient-to-r from-brand to-brand-2 scale-125 shadow-glow' 
                      : 'bg-muted-foreground/30'
                  }`}
                />
              ))}
            </div>
            
            {/* Swipe Animation Overlay */}
            {isSwipeAnimating && (
              <div className="absolute inset-0 pointer-events-none">
                <div className="swipe-feedback-animation">
                  <div className="swipe-indicator">
                    <span className="text-brand font-semibold">
                      {swipeDirection === 'left' ? '← Swipe!' : 'Swipe! →'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Spacer for scroll effect (no extra space on mobile) */}
      <div className="py-0 md:py-16" />

      {/* Clean Footer */}
        <footer className="max-w-7xl mx-auto px-6 mt-8 md:mt-0 pt-0 md:pt-64 pb-4 md:pb-32 text-center text-muted-foreground animate-fade-in mobile-footer" style={{ animationDelay: '1s' }}>
        <div className="flex justify-center gap-8 mb-8 mobile-footer-links">
          <a href="mailto:adam-polat@outlook.com" className="text-muted-foreground hover:text-brand transition-colors flex items-center gap-2">
            <svg className="w-6 h-6 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
            </svg>
            Email
          </a>
          <a href="https://www.linkedin.com/in/adam-polat-976863246/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-brand transition-colors flex items-center gap-2">
            <svg className="w-6 h-6 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd"/>
            </svg>
            LinkedIn
          </a>
          <a href="/Adam_Polat_Resume.pdf" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-brand transition-colors flex items-center gap-2">
            <svg className="w-6 h-6 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/>
            </svg>
            CV
          </a>
          <a href="https://calendly.com/adam-polat/30min" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-brand transition-colors flex items-center gap-2">
            <svg className="w-6 h-6 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
            </svg>
            Book a Call
          </a>
        </div>
        <p>© {new Date().getFullYear()} Adam Polat. All rights reserved.</p>
      </footer>

      {/* Info Panel: full-screen on mobile, sidebar on desktop */}
      <div className={`fixed inset-0 md:inset-y-0 md:right-0 md:left-auto w-full md:w-96 bg-background/95 backdrop-blur-lg md:border-l border-border/50 transform transition-transform duration-300 ease-in-out z-50 ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-foreground">Project Details</h3>
            <button 
              onClick={closeSidebar}
              className="p-2 hover:bg-muted/50 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          {selectedItem && (
            <div className="flex-1 overflow-y-auto">
              {/* Media Preview */}
              <div className="mb-6">
                <div className="aspect-[9/16] bg-muted/20 rounded-lg overflow-hidden border border-border/50">
                  {selectedItem.type === "video" ? (
                    <img
                      src={selectedItem.thumbnail}
                      alt="Video thumbnail"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={selectedItem.src}
                      alt="Project image"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>

              {/* Project Info */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Project Title</h4>
                  <p className="text-muted-foreground">{getProjectInfo(selectedItem.id).title}</p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Role</h4>
                  <p className="text-muted-foreground">{getProjectInfo(selectedItem.id).role}</p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Description</h4>
                  <p className="text-muted-foreground">{getProjectInfo(selectedItem.id).note}</p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Tools & Platforms</h4>
                  <div className="flex flex-wrap gap-2">
                    {getProjectInfo(selectedItem.id).technologies.map((tech, index) => (
                      <span key={index} className="px-3 py-1 bg-brand/20 text-brand rounded-full text-sm">{tech}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Year</h4>
                  <p className="text-muted-foreground">2025</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          onClick={closeSidebar}
        />
      )}
    </div>
  );
}

function OrbitRing({ slot, setSlot, n, visibleSlots, step, onPrevious, onNext, onShuffle, onItemClick }: { 
  slot: number; 
  setSlot: (s: number) => void; 
  n: number; 
  visibleSlots: number; 
  step: number;
  onPrevious: () => void;
  onNext: () => void;
  onShuffle: () => void;
  onItemClick: (item: any) => void;
}) {
  // Geometry — balanced 18-card ring (original desktop sizing)
  const rx = 600; // horizontal radius (px) — balanced size
  const ry = 400; // vertical radius (px) — good proportions
  const centerYOffset = 0; // bottom-centre positioning
  const ringScale = 1.0; // full scale for better visibility

  // rotation so the current slot sits at theta = 90° (bottom)
  const rotation = 90 - (slot % visibleSlots) * step; // degrees
  console.log('OrbitRing rotation:', rotation, 'slot:', slot, 'step:', step);
  
  // Debug slot changes for animation
  useEffect(() => {
    console.log('Slot changed to:', slot, 'rotation:', rotation);
  }, [slot, rotation]);

  // Precompute metrics for render (perfectly even spacing)
  const cards = useMemo(() => {
    return Array.from({ length: visibleSlots }, (_, s) => {
      const thetaDeg = s * step + rotation; // degrees
      const theta = (thetaDeg * Math.PI) / 180;
      
      // Perfect circular positioning - no custom adjustments
      const x = rx * Math.cos(theta);
      const y = ry * Math.sin(theta); // y>0 downwards

      // depth factor based on y position: bottom=1, top=0
      const depth = (y / ry + 1) / 2; // 0..1
      const scale = ringScale * (0.5 + depth * 0.7); // 0.5..1.2 (reduced gap at back)
      const opacity = 0.3 + depth * 0.7; // 0.3..1.0 (original visibility)
      const z = Math.round(depth * 1000);
      const active = s === (slot % visibleSlots + visibleSlots) % visibleSlots;
      const itemIdx = s % n;

      return { s, itemIdx, x, y, depth, scale, opacity, z, active };
    });
  }, [visibleSlots, rotation, rx, ry, step, slot, n, ringScale]);

  return (
    <div className="relative h-[850px] md:h-[900px] flex items-center justify-center mobile-ring-container">
      <div className="relative w-full h-full">
        {cards.map((c) => (
          <div
            key={c.s}
            className="absolute left-1/2 top-1/2 will-change-transform cursor-pointer"
            style={{
              transform: `translate3d(calc(-50% + ${c.x}px), calc(-50% + ${centerYOffset + c.y}px), 0) scale(${c.scale})`,
              transition: "transform 500ms cubic-bezier(0.4, 0, 0.2, 1), opacity 300ms ease-out",
              opacity: c.opacity,
              zIndex: 100 + c.z,
              willChange: "transform, opacity",
            }}
            onClick={() => setSlot(c.s)}
            aria-current={c.active}
          >
                    <VideoCard 
                      item={items[c.itemIdx]} 
                      active={c.active}
                      onPrevious={onPrevious}
                      onNext={onNext}
                      onShuffle={onShuffle}
                      onItemClick={onItemClick}
                    />
          </div>
        ))}
      </div>
    </div>
  );
}

function VideoCard({ item, active, onPlay, onPause, onPrevious, onNext, onShuffle, onRepeat, onItemClick }: { 
  item: any; 
  active?: boolean;
  onPlay?: () => void;
  onPause?: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  onShuffle?: () => void;
  onRepeat?: () => void;
  onItemClick?: (item: any) => void;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLooping, setIsLooping] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sizeCls = active ? "w-[240px] md:w-[300px] mobile-card-active" : "w-[150px] md:w-[200px] mobile-card-inactive";
  const [isShuffling, setIsShuffling] = useState(false);
  const [cardAnimKey, setCardAnimKey] = useState(0);

  // Update progress bar for videos
  useEffect(() => {
    if (item.type === "video" && videoRef.current) {
      const video = videoRef.current;
      const updateTime = () => setCurrentTime(video.currentTime);
      const updateDuration = () => setDuration(video.duration);
      
      video.addEventListener('timeupdate', updateTime);
      video.addEventListener('loadedmetadata', updateDuration);
      video.addEventListener('canplay', updateDuration);
      
      return () => {
        video.removeEventListener('timeupdate', updateTime);
        video.removeEventListener('loadedmetadata', updateDuration);
        video.removeEventListener('canplay', updateDuration);
      };
    }
  }, [item.type, active]);

  // Reset video when switching items
  useEffect(() => {
    if (item.type === "video" && videoRef.current) {
      const video = videoRef.current;
      video.pause();
      video.currentTime = 0;
      setIsPlaying(false);
      setCurrentTime(0);
    }
  }, [item.id]);

  // Handle video end - go back to thumbnail
  const handleVideoEnded = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  const handlePlayPause = () => {
    if (item.type === "video" && videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        onPause?.();
      } else {
        videoRef.current.play();
        onPlay?.();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handlePrevious = () => {
    console.log('VideoCard Previous clicked, function exists:', !!onPrevious);
    onPrevious?.();
  };

  const handleNext = () => {
    console.log('VideoCard Next clicked, function exists:', !!onNext);
    onNext?.();
  };

  const handleShuffle = () => {
    onShuffle?.();
  };

  const handleRepeat = () => {
    if (item.type === "video") {
      setIsLooping(!isLooping);
      if (videoRef.current) {
        videoRef.current.loop = !isLooping;
      }
    }
    onRepeat?.();
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;
  
  return (
    <div className={sizeCls}>
      <div className={active ? "frame-retro animate-glow-pulse" : "frame-base"}>
        <div className={active ? "frame-retro-inner" : "frame-base-inner"}>
          {/* Media content */}
          <div
            key={cardAnimKey}
            className={`aspect-[9/16] bg-muted/90 backdrop-blur-sm border border-border/50 rounded-lg overflow-hidden transition-all duration-300 hover:bg-muted/70 hover:border-brand/30 relative ${isShuffling ? 'card-shuffle-pulse' : ''}`}
          >
            {item.type === "video" ? (
              <>
                {/* Thumbnail preview - shown by default */}
                <img
                  src={item.thumbnail}
                  alt="Video thumbnail"
                  className={`w-full h-full object-cover transition-opacity duration-300 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}
                  onError={() => setHasError(true)}
                  onLoad={() => setHasError(false)}
                />
                {/* Video element - hidden by default, shown when playing */}
                <video
                  ref={videoRef}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${isPlaying ? 'opacity-100' : 'opacity-0'}`}
                  preload="metadata"
                  muted
                  loop={isLooping}
                  onError={() => setHasError(true)}
                  onLoadStart={() => setHasError(false)}
                  onEnded={handleVideoEnded}
                >
                  <source src={item.src} type="video/mp4" />
                </video>
                        {/* Video indicator - small play icon overlay */}
                        <div className="absolute top-2 right-2 w-6 h-6 bg-black/70 rounded-full flex items-center justify-center">
                          <Play className="h-3 w-3 text-white ml-0.5" />
          </div>
              </>
            ) : (
              <>
                <img
                  src={item.src}
                  alt="Portfolio image"
                  className="w-full h-full object-cover"
                  onError={() => setHasError(true)}
                  onLoad={() => setHasError(false)}
                />
                        {/* Image indicator - small image icon overlay */}
                        <div className="absolute top-2 right-2 w-6 h-6 bg-black/70 rounded-full flex items-center justify-center">
                          <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                          </svg>
                        </div>
              </>
            )}
            {hasError && (
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-muted/90">
                <span className="text-sm opacity-60">
                  {item.type === "video" ? "Video unavailable" : "Image unavailable"}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced player controls - show on all elements for visual consistency */}
      <div className="mt-3">
        <div className="h-[2px] bg-white/30 rounded-full relative">
          <div 
            className="h-[2px] bg-gradient-to-r from-brand to-brand-2 rounded-full transition-all duration-300" 
            style={{ width: `${item.type === "video" ? progressPercentage : 0}%` }} 
          />
          <div 
            className="absolute -top-[3px] h-2 w-2 rounded-full bg-brand shadow-glow transition-all duration-300" 
            style={{ left: `calc(${item.type === "video" ? progressPercentage : 0}% - 4px)` }} 
          />
        </div>
        <div className="mt-2 flex items-center justify-center text-foreground/80">
          <div className="flex items-center gap-4">
            <button 
              className="icon-ghost hover:scale-110 transition-transform" 
              aria-label="Shuffle"
              onClick={(e) => {
                e.stopPropagation();
                console.log('Shuffle button clicked');
                onShuffle?.();
              }}
            >
              <Shuffle className="h-5 w-5"/>
            </button>
            <button 
              className="icon-ghost hover:scale-110 transition-transform" 
              aria-label="Previous"
              onClick={(e) => {
                e.stopPropagation();
                console.log('Previous button clicked');
                onPrevious?.();
              }}
            >
              <SkipBack className="h-6 w-6"/>
            </button>
            <button 
              className="btn-retro btn-circle btn-circle-lg hover-glow" 
              onClick={item.type === "video" ? handlePlayPause : undefined}
              aria-label={item.type === "video" ? (isPlaying ? "Pause" : "Play") : "Image"}
              style={{ opacity: item.type === "video" ? 1 : 0.5 }}
            >
              {item.type === "video" ? (
                isPlaying ? <Pause className="h-5 w-5"/> : <Play className="h-5 w-5"/>
              ) : (
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
              )}
            </button>
            <button 
              className="icon-ghost hover:scale-110 transition-transform" 
              aria-label="Next"
              onClick={(e) => {
                e.stopPropagation();
                console.log('Next button clicked');
                onNext?.();
              }}
            >
              <SkipForward className="h-6 w-6"/>
            </button>
            <button 
              className={`icon-ghost hover:scale-110 transition-transform ${isLooping ? 'text-brand bg-brand/20 shadow-glow' : ''}`}
              aria-label="Repeat"
              onClick={item.type === "video" ? handleRepeat : undefined}
              style={{ opacity: item.type === "video" ? 1 : 0.5 }}
            >
              <div className="relative">
                <Repeat className={`h-5 w-5 ${isLooping ? 'text-brand' : ''}`}/>
                {isLooping && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-brand rounded-full shadow-glow"></div>
                )}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced title */}
      <div className="mt-2 text-center text-sm text-muted-foreground hover:text-foreground transition-colors duration-300">
        {item.title}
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

      /* Shuffle bounce animation */
      @keyframes shuffle-bounce {
        0% { transform: translateY(0) scale(1); }
        30% { transform: translateY(-4px) scale(1.05); }
        60% { transform: translateY(0) scale(0.98); }
        100% { transform: translateY(0) scale(1); }
      }
      .shuffle-bounce {
        animation: shuffle-bounce 0.5s ease;
      }

      /* Card shuffle pulse (applies to the media container) */
      @keyframes card-shuffle-pulse {
        0%   { transform: scale(1); }
        25%  { transform: scale(1.02); }
        50%  { transform: scale(0.98); }
        75%  { transform: scale(1.01); }
        100% { transform: scale(1); }
      }
      .card-shuffle-pulse {
        animation: card-shuffle-pulse 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        will-change: transform;
      }

      /* iPhone 14 Pro Max width tweaks (<=430px) */
       @media (max-width: 430px) {
         .mobile-footer {
           margin-top: 16px !important; /* move footer down on small iPhones */
           padding-top: 0 !important;
         }
        .mobile-footer-links {
          margin-bottom: 8px !important; /* smaller gap above copyright */
        }
        .mobile-ring-container {
          margin-bottom: 0 !important;
        }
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

      /* Background Animation */
      .bg-animated {
        background: 
          radial-gradient(1200px 600px at 50% calc(0% + var(--scroll) * 0.06px), hsl(210 40% 2% / 0.85), transparent 60%),
          radial-gradient(900px 500px at 80% calc(40% + var(--scroll) * 0.08px), hsl(200 90% 55% / 0.08), transparent 60%),
          radial-gradient(700px 400px at 20% calc(70% + var(--scroll) * 0.05px), hsl(var(--brand) / 0.06), transparent 60%),
          linear-gradient(180deg, hsl(220 15% 6%), hsl(220 10% 4%));
      }

      /* Mobile Swipe Animation */
      .swipe-feedback-animation {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        animation: swipePulse 0.3s ease-out;
      }
      
      .swipe-indicator {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        border: 1px solid hsl(var(--brand) / 0.3);
        border-radius: 20px;
        padding: 8px 16px;
        box-shadow: 0 8px 32px hsl(var(--brand) / 0.2);
      }
      
      @keyframes swipePulse {
        0% {
          opacity: 0;
          transform: translate(-50%, -50%) scale(0.8);
        }
        50% {
        opacity: 1;
          transform: translate(-50%, -50%) scale(1.1);
        }
        100% {
          opacity: 0;
          transform: translate(-50%, -50%) scale(1);
        }
      }

      /* Mobile Progress Dots Enhancement */
      .mobile-ring-container .space-x-2 > div {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }
      
      .mobile-ring-container .space-x-2 > div:hover {
        transform: scale(1.2);
      }

      /* Mobile Video - Ensure proper display */
      .mobile-ring-container video {
        position: absolute !important;
        top: 0 !important;
        left: 0 !important;
        width: 100% !important;
        height: 100% !important;
        object-fit: cover !important;
        z-index: 10 !important;
        display: block !important;
      }
      
      /* Ensure container properly constrains video */
      .mobile-ring-container .aspect-\\[9\\/16\\] {
        position: relative !important;
        overflow: hidden !important;
      }
      
      /* Robust centering for mobile video to avoid top-stuck issue */
      .mobile-ring-container .mobile-video {
        position: absolute !important;
        top: 50% !important;
        left: 50% !important;
        transform: translate(-50%, -50%) !important;
        min-width: 100% !important;
        min-height: 100% !important;
        width: auto !important;
        height: auto !important;
        object-fit: cover !important;
      }
    `}</style>
  );
}

// Mobile-specific card component - EXACT COPY of desktop VideoCard
function MobileCard({ item, onPrevious, onNext, onShuffle, onItemClick }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLooping, setIsLooping] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);
  const [cardAnimKey, setCardAnimKey] = useState(0);
  const videoRef = useRef(null);
  const active = true; // Mobile is always active

  // Update progress bar for videos - EXACT COPY from desktop
  useEffect(() => {
    if (item.type === "video" && videoRef.current) {
      const video = videoRef.current;
      const updateTime = () => setCurrentTime(video.currentTime);
      const updateDuration = () => setDuration(video.duration);
      
      video.addEventListener('timeupdate', updateTime);
      video.addEventListener('loadedmetadata', updateDuration);
      video.addEventListener('canplay', updateDuration);
      
      // Force video to load
      console.log('Mobile: Forcing video load for:', item.src);
      video.load();
      
      return () => {
        video.removeEventListener('timeupdate', updateTime);
        video.removeEventListener('loadedmetadata', updateDuration);
        video.removeEventListener('canplay', updateDuration);
      };
    }
  }, [item.type, active, item.src]);

  // Reset video when switching items - EXACT COPY from desktop
  useEffect(() => {
    if (item.type === "video" && videoRef.current) {
      const video = videoRef.current;
      video.pause();
      video.currentTime = 0;
      setIsPlaying(false);
      setCurrentTime(0);
    }
  }, [item.id]);

  // Handle video end - go back to thumbnail - EXACT COPY from desktop
  const handleVideoEnded = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  const handlePlayPause = () => {
    if (item.type === "video" && videoRef.current) {
      console.log('Mobile video play/pause clicked, isPlaying:', isPlaying);
      console.log('Video src:', item.src);
      console.log('Video element:', videoRef.current);
      
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
        console.log('Mobile video paused');
      } else {
        videoRef.current.play().catch(error => {
          console.error('Mobile video play error:', error);
          setHasError(true);
        });
        setIsPlaying(true);
        console.log('Mobile video playing');
      }
    } else {
      console.log('Mobile video not ready - type:', item.type, 'videoRef:', !!videoRef.current);
    }
  };

  const handlePrevious = () => {
    console.log('MobileCard Previous clicked, function exists:', !!onPrevious);
    onPrevious?.();
  };

  const handleNext = () => {
    console.log('MobileCard Next clicked, function exists:', !!onNext);
    onNext?.();
  };

  const handleShuffle = () => {
    setIsShuffling(true);
    setCardAnimKey((k) => k + 1);
    setTimeout(() => setIsShuffling(false), 500);
    onShuffle?.();
  };

  const handleRepeat = () => {
    if (item.type === "video") {
      setIsLooping(!isLooping);
      if (videoRef.current) {
        videoRef.current.loop = !isLooping;
      }
    }
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  const sizeCls = "w-full max-w-xs sm:max-w-sm"; // Responsive with smaller max-width for mobile

  return (
    <div className={`${sizeCls} relative`}>
      {/* Outside top-right info button */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onItemClick?.(item);
        }}
        className="absolute top-6 -right-3 w-10 h-10 bg-gray-800/90 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors z-40 shadow-lg ring-2 ring-white/30 backdrop-blur-sm"
        aria-label="Info"
      >
        <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
      </button>
      <div className="frame-retro animate-glow-pulse">
        <div className="frame-retro-inner">
          {/* Media content - EXACT COPY from desktop */}
          <div 
            key={cardAnimKey} // Key to force re-render and re-trigger animation
            className={`aspect-[9/16] bg-muted/90 backdrop-blur-sm border border-border/50 rounded-lg overflow-hidden transition-all duration-300 hover:bg-muted/70 hover:border-brand/30 relative ${isShuffling ? 'card-shuffle-pulse' : ''}`}
          >
            {item.type === "video" ? (
              <>
                {/* Thumbnail preview - shown by default */}
                <img
                  src={item.thumbnail}
                  alt="Video thumbnail"
                  className={`w-full h-full object-cover transition-opacity duration-300 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}
                  onError={() => setHasError(true)}
                  onLoad={() => setHasError(false)}
                />
                {/* Video element - Mobile optimized */}
                <video
                  ref={videoRef}
                  className={`absolute inset-0 w-full h-full mobile-video object-cover transition-opacity duration-300 ${isPlaying ? 'opacity-100' : 'opacity-0'}`}
                  preload="auto"
                  muted
                  loop={isLooping}
                  playsInline
                  webkit-playsinline="true"
                  onError={() => setHasError(true)}
                  onLoadStart={() => setHasError(false)}
                  onEnded={handleVideoEnded}
                >
                  <source src={item.src} type="video/mp4" />
                </video>
                
                {/* Error message if video fails to load */}
                {hasError && (
                  <div className="absolute inset-0 flex items-center justify-center bg-red-900/20 text-red-400 text-sm p-4 text-center">
                    <div>
                      <p>Video failed to load</p>
                      <p className="text-xs mt-1">{item.src}</p>
                    </div>
                  </div>
                )}
                {/* Video indicator - small play icon overlay */}
                <div className="absolute top-2 right-2 w-6 h-6 bg-black/70 rounded-full flex items-center justify-center">
                  <Play className="h-3 w-3 text-white ml-0.5" />
                </div>
              </>
            ) : (
              <>
                <img
                  src={item.src}
                  alt="Portfolio image"
                  className="w-full h-full object-cover"
                  onError={() => setHasError(true)}
                  onLoad={() => setHasError(false)}
                />
                {/* Image indicator - small image icon overlay */}
                <div className="absolute top-2 right-2 w-6 h-6 bg-black/70 rounded-full flex items-center justify-center">
                  <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                </div>
              </>
            )}
            {hasError && (
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-muted/90">
                <span className="text-sm opacity-60">
                  {item.type === "video" ? "Video unavailable" : "Image unavailable"}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced player controls - EXACT COPY from desktop */}
      <div className="mt-2">
        <div className="h-[2px] bg-white/30 rounded-full relative">
          <div 
            className="h-[2px] bg-gradient-to-r from-brand to-brand-2 rounded-full transition-all duration-300" 
            style={{ width: `${item.type === "video" ? progressPercentage : 0}%` }} 
          />
          <div 
            className="absolute -top-[3px] h-2 w-2 rounded-full bg-brand shadow-glow transition-all duration-300" 
            style={{ left: `${item.type === "video" ? progressPercentage : 0}%`, transform: 'translateX(-50%)' }} 
          />
        </div>
        <div className="mt-1 flex items-center justify-center text-foreground/80">
          <div className="flex items-center gap-4">
            <button 
              className={`icon-ghost transition-transform ${isShuffling ? 'shuffle-bounce' : 'hover:scale-110'}`} 
              aria-label="Shuffle"
              onClick={(e) => {
                e.stopPropagation();
                console.log('Mobile Shuffle button clicked');
                setIsShuffling(true);
                // retrigger animation by bumping key
                setCardAnimKey((k) => k + 1);
                setTimeout(() => setIsShuffling(false), 500);
                onShuffle?.();
              }}
            >
              <Shuffle className={`h-5 w-5 ${isShuffling ? 'text-brand' : ''}`}/>
            </button>
            <button 
              className="icon-ghost hover:scale-110 transition-transform" 
              aria-label="Previous"
              onClick={(e) => {
                e.stopPropagation();
                console.log('Mobile Previous button clicked');
                onPrevious?.();
              }}
            >
              <SkipBack className="h-6 w-6"/>
            </button>
            <button 
              className="btn-retro btn-circle btn-circle-lg hover-glow" 
              onClick={item.type === "video" ? handlePlayPause : undefined}
              aria-label={item.type === "video" ? (isPlaying ? "Pause" : "Play") : "Image"}
              style={{ opacity: item.type === "video" ? 1 : 0.5 }}
            >
              {item.type === "video" ? (
                isPlaying ? <Pause className="h-5 w-5"/> : <Play className="h-5 w-5"/>
              ) : (
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
              )}
            </button>
            <button 
              className="icon-ghost hover:scale-110 transition-transform" 
              aria-label="Next"
              onClick={(e) => {
                e.stopPropagation();
                console.log('Mobile Next button clicked');
                onNext?.();
              }}
            >
              <SkipForward className="h-6 w-6"/>
            </button>
            <button 
              className={`icon-ghost hover:scale-110 transition-transform ${isLooping ? 'text-brand bg-brand/20 shadow-glow' : ''}`}
              aria-label="Repeat"
              onClick={item.type === "video" ? handleRepeat : undefined}
              style={{ opacity: item.type === "video" ? 1 : 0.5 }}
            >
              <div className="relative">
                <Repeat className={`h-5 w-5 ${isLooping ? 'text-brand' : ''}`}/>
                {isLooping && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-brand rounded-full shadow-glow"></div>
                )}
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
