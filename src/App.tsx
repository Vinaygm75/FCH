import React, { useState, useEffect } from 'react';
import { 
  motion, 
  AnimatePresence,
  useScroll,
  useTransform
} from 'motion/react';
import { 
  Star, 
  X, 
  ArrowRight, 
  Check, 
  Phone, 
  Clock, 
  Instagram, 
  Facebook, 
  MessageCircle,
  Sparkles, 
  Heart, 
  Coffee, 
  Award, 
  Flame,
  Zap,
  MapPin,
  CheckCircle,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Mail,
  Menu
} from 'lucide-react';
import emailjs from '@emailjs/browser';

import { CAFE_CONFIG } from './config';
import { MENU_ITEMS } from './data';
import { MenuItem } from './types';

export function FCHLogo({ 
  size = "md", 
  showLines = false,
  className = "" 
}: { 
  size?: "sm" | "md" | "lg"; 
  showLines?: boolean;
  className?: string; 
}) {
  const fontSizes = {
    sm: {
      big: "text-2xl md:text-3xl",
      container: "mx-1 text-[5px] md:text-[6px] leading-[1.05]",
      lines: "w-4 h-[1.5px]"
    },
    md: {
      big: "text-4xl md:text-5xl",
      container: "mx-1.5 text-[8px] md:text-[10px] leading-[1.05]",
      lines: "w-6 h-[2px]"
    },
    lg: {
      big: "text-6xl md:text-7xl",
      container: "mx-2 text-[12px] md:text-[14px] leading-[1.05]",
      lines: "w-8 h-[2px]"
    }
  }[size];

  return (
    <div className={`flex items-center select-none font-sans ${className}`}>
      {showLines && (
        <div className={`${fontSizes.lines} bg-[#E85D04] mr-2 opacity-85`} />
      )}
      
      {/* Logo container */}
      <div className="flex items-center leading-none">
        {/* Big F and C */}
        <span className={`${fontSizes.big} font-black text-[#E85D04] tracking-tighter`}>FC</span>
        
        {/* Stacked FILTER COFFEE HOUSE in 3 lines */}
        <div className={`flex flex-col justify-center ${fontSizes.container} font-black text-[#E85D04] tracking-widest text-left uppercase`}>
          <span>Filter</span>
          <span>Coffee</span>
          <span>House</span>
        </div>
        
        {/* Big H */}
        <span className={`${fontSizes.big} font-black text-[#E85D04] tracking-tighter`}>H</span>
      </div>

      {showLines && (
        <div className={`${fontSizes.lines} bg-[#E85D04] ml-2 opacity-85`} />
      )}
    </div>
  );
}

function ImageWithLoader({ 
  src, 
  alt, 
  className = "", 
  referrerPolicy = "no-referrer" as const,
  loading = "lazy" as const
}: { 
  src: string; 
  alt: string; 
  className?: string; 
  referrerPolicy?: "no-referrer" | "no-referrer-when-downgrade" | "origin" | "origin-when-cross-origin" | "same-origin" | "strict-origin" | "strict-origin-when-cross-origin" | "unsafe-url";
  loading?: "lazy" | "eager";
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden rounded-xl bg-white/[0.02] flex items-center justify-center">
      {/* Skeleton loader / pulse effect */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-white/5 animate-pulse flex items-center justify-center">
          <div className="text-[#E85D04]/30">
            <Coffee className="w-8 h-8 animate-spin-slow" />
          </div>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy={referrerPolicy}
        onLoad={() => setIsLoaded(true)}
        className={`${className} transition-opacity duration-500 ease-out ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

export default function App() {
  // Check if we are in preview mode (development, local, or run.app)
  const isPreviewMode = typeof window !== 'undefined' && (
    window.location.hostname.includes('localhost') || 
    window.location.hostname.includes('127.0.0.1') || 
    window.location.hostname.includes('run.app')
  );

  // Preloader State
  const [loading, setLoading] = useState<boolean>(true);
  const [loadPercentage, setLoadPercentage] = useState<number>(0);

  const [selectedSizes, setSelectedSizes] = useState<Record<string, 'Mini' | 'Regular'>>({});
  const [isMenuModalOpen, setIsMenuModalOpen] = useState<boolean>(false);
  
  // Favourites State
  const [favourites, setFavourites] = useState<string[]>([]);

  // Menu Modal Category Filter
  type CategoryFilter = 'all' | 'hot-coffee' | 'cold-coffee' | 'not-coffee' | 'softies' | 'snacks' | 'maggie' | 'buns' | 'bites';
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState<boolean>(false);
  const [isNavbarMenuOpen, setIsNavbarMenuOpen] = useState<boolean>(false);
  const [showAllItems, setShowAllItems] = useState<boolean>(false);

  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: '', phone: '', message: '' });
  const [feedbackText, setFeedbackText] = useState<string>('');
  const [contactLoading, setContactLoading] = useState<boolean>(false);
  const [feedbackStatus, setFeedbackStatus] = useState<'success' | 'error' | null>(null);
  const [emailStatusMessage, setEmailStatusMessage] = useState<string>('');

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Image loading error fallbacks
  const [coffeeImgError, setCoffeeImgError] = useState<boolean>(false);
  const [samosaImgError, setSamosaImgError] = useState<boolean>(false);

  // Scroll & Parallax states/hooks
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 80]);

  // Preloader progress simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadPercentage((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 10 > 100 ? 100 : prev + Math.floor(Math.random() * 15) + 10;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const toggleFavourite = (id: string, name: string) => {
    setFavourites((prev) => {
      if (prev.includes(id)) {
        showToast(`Removed ${name} from favourites`);
        return prev.filter((favId) => favId !== id);
      } else {
        showToast(`Saved ${name} to favourites! 🤎`);
        return [...prev, id];
      }
    });
  };

  // Contact Form EmailJS Handler
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.phone || !contactForm.message) {
      showToast("Please fill in all fields.");
      return;
    }

    setContactLoading(true);
    
    const isMock = 
      CAFE_CONFIG.emailjs.serviceId.includes("service_fch_") ||
      CAFE_CONFIG.emailjs.templateId.includes("template_fch_") ||
      CAFE_CONFIG.emailjs.publicKey.includes("public_key");

    if (isMock) {
      setTimeout(() => {
        setContactLoading(false);
        setFeedbackStatus('success');
        setEmailStatusMessage("Thank you! Your message has been sent successfully. (Configure real EmailJS parameters in src/config.ts to connect your live mailbox).");
        setContactForm({ name: '', phone: '', message: '' });
      }, 1500);
    } else {
      try {
        const templateParams = {
          from_name: contactForm.name,
          from_phone: contactForm.phone,
          message: contactForm.message,
          subject: "FCH Customer Feedback"
        };

        const res = await emailjs.send(
          CAFE_CONFIG.emailjs.serviceId,
          CAFE_CONFIG.emailjs.templateId,
          templateParams,
          CAFE_CONFIG.emailjs.publicKey
        );

        if (res.status === 200) {
          setContactLoading(false);
          setFeedbackStatus('success');
          setEmailStatusMessage("Your message has been sent directly to the owner! We will contact you soon.");
          setContactForm({ name: '', phone: '', message: '' });
        } else {
          throw new Error("Failed to deliver message.");
        }
      } catch (error: any) {
        setContactLoading(false);
        setFeedbackStatus('error');
        setEmailStatusMessage(error?.message || "Delivery failed. Please try again later or call us.");
      }
    }
  };

  // Three hand-selected featured items matching the menu layout of the image
  const featuredItems = [
    MENU_ITEMS.find(item => item.id === 'hc1') || MENU_ITEMS[0], // Signature Filter Coffee
    MENU_ITEMS.find(item => item.id === 'sf6') || MENU_ITEMS[0], // Filter Coffee Softy with Brownie
    MENU_ITEMS.find(item => item.id === 'cc1') || MENU_ITEMS[0],  // Signature Cold Coffee
  ];

  // Category list for full menu modal
  const categories: { key: CategoryFilter; label: string }[] = [
    { key: 'all', label: 'All Items' },
    { key: 'hot-coffee', label: 'Hot Coffee' },
    { key: 'cold-coffee', label: 'Cold Coffee' },
    { key: 'not-coffee', label: 'Tea & Beverages' },
    { key: 'softies', label: 'Softies' },
    { key: 'snacks', label: 'Snacks' },
    { key: 'maggie', label: 'Maggie Specials' },
    { key: 'buns', label: 'Buns' },
    { key: 'bites', label: 'Bites' }
  ];

  const filteredMenuItems = activeCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white font-sans overflow-x-hidden selection:bg-[#E85D04] selection:text-white">
      
      {/* 1. APP PRELOADER */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0B0B]"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative flex flex-col items-center">
              <motion.div 
                className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#6F4E37] to-[#E85D04] p-1 shadow-[0_0_40px_rgba(232,93,4,0.3)] mb-6 flex items-center justify-center text-3xl"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                ☕
              </motion.div>
              <FCHLogo size="lg" showLines className="mb-6" />
              
              <div className="w-48 h-[2px] bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#6F4E37] to-[#E85D04]"
                  initial={{ width: 0 }}
                  animate={{ width: `${loadPercentage}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1.1 MAIN PAGE ANIMATION WRAPPER */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >

      {/* 2. TOAST NOTIFICATION */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed bottom-6 left-6 z-50 px-5 py-3.5 glass-card rounded-2xl flex items-center gap-3 border border-[#E85D04]/30 shadow-2xl glow-border-orange"
          >
            <Sparkles className="w-4 h-4 text-[#E85D04] animate-pulse" />
            <span className="text-sm font-medium tracking-wide text-white">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. TRANSPARENT GLASSMORPHISM NAVBAR */}
      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-7xl z-40 rounded-full transition-all duration-300 ease-out px-6 ${
        isScrolled 
          ? 'glass-nav-scrolled py-2.5' 
          : 'glass-nav-top py-3.5'
      }`}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group transition-transform duration-200 active:scale-95">
            <FCHLogo size="sm" showLines />
          </a>

          {/* Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-xs uppercase tracking-widest text-[#BDBDBD] hover:text-[#E85D04] transition-colors">About Us</a>
            <a href="#menu" className="text-xs uppercase tracking-widest text-[#BDBDBD] hover:text-[#E85D04] transition-colors">Menu</a>
            <a href="#contact" className="text-xs uppercase tracking-widest text-[#BDBDBD] hover:text-[#E85D04] transition-colors">Contact</a>
          </div>

          {/* WhatsApp Button */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* Hamburger Categories Menu Button */}
            <button 
              onClick={() => setIsNavbarMenuOpen(true)}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 transition-all border border-white/10 flex items-center justify-center gap-2 text-[#F5E6D3] hover:text-[#E85D04] group active:scale-95"
              aria-label="Open Categories Menu"
            >
              <Menu className="w-4.5 h-4.5 transition-transform duration-300 group-hover:scale-110" />
              <span className="text-[10px] uppercase font-bold tracking-widest hidden md:inline-block">Menu</span>
            </button>

            <motion.a 
              href={`https://wa.me/${CAFE_CONFIG.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              animate={{ scale: [1, 1.05, 1], boxShadow: ["0 0 0 0px rgba(232,93,4,0)", "0 0 0 6px rgba(232,93,4,0.15)", "0 0 0 0px rgba(232,93,4,0)"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="px-5 py-2 rounded-full border border-[#E85D04]/40 hover:bg-[#E85D04]/10 text-white text-[10px] font-bold uppercase tracking-widest transition-all hidden sm:inline-block hover:border-[#E85D04] cursor-pointer"
            >
              WhatsApp Contact
            </motion.a>
          </div>
        </div>
      </nav>

      {/* 3.1 SLIDING DRAWER MENU */}
      <AnimatePresence>
        {isNavbarMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNavbarMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
            />

            {/* Sliding Panel */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[420px] z-50 glass-card-solid p-8 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                {/* Header of Drawer */}
                <div className="flex items-center justify-between pb-6 border-b border-white/5 mb-8">
                  <FCHLogo size="sm" showLines />
                  <button 
                    onClick={() => setIsNavbarMenuOpen(false)}
                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/11 transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5 text-[#E85D04]" />
                  </button>
                </div>

                {/* Main Nav Links */}
                <div className="flex flex-col gap-4 mb-10">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#BDBDBD]/40 mb-1">Navigation</span>
                  <a 
                    href="#about" 
                    onClick={() => setIsNavbarMenuOpen(false)}
                    className="text-lg font-serif font-bold text-white hover:text-[#E85D04] transition-colors flex items-center justify-between py-2 border-b border-white/5"
                  >
                    <span>About Us</span>
                    <ArrowRight className="w-4 h-4 opacity-40" />
                  </a>
                  <a 
                    href="#menu" 
                    onClick={() => {
                      setIsNavbarMenuOpen(false);
                      setActiveCategory('all');
                      const menuSec = document.getElementById('menu');
                      if (menuSec) {
                        menuSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    className="text-lg font-serif font-bold text-white hover:text-[#E85D04] transition-colors flex items-center justify-between py-2 border-b border-white/5"
                  >
                    <span>Full Menu</span>
                    <ArrowRight className="w-4 h-4 opacity-40" />
                  </a>
                  <a 
                    href="#contact" 
                    onClick={() => setIsNavbarMenuOpen(false)}
                    className="text-lg font-serif font-bold text-white hover:text-[#E85D04] transition-colors flex items-center justify-between py-2 border-b border-white/5"
                  >
                    <span>Contact & Location</span>
                    <ArrowRight className="w-4 h-4 opacity-40" />
                  </a>
                </div>

                {/* Categories Menu List */}
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#BDBDBD]/40 mb-1">Filter Menu by Category</span>
                  <div className="grid grid-cols-1 gap-2 max-h-[350px] overflow-y-auto pr-1 scrollbar-thin">
                    {categories.map((cat) => {
                      const isActive = activeCategory === cat.key;
                      return (
                        <button
                          key={`drawer-${cat.key}`}
                          onClick={() => {
                            setActiveCategory(cat.key);
                            setShowAllItems(false);
                            setIsNavbarMenuOpen(false);
                            const menuSec = document.getElementById('menu');
                            if (menuSec) {
                              menuSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }
                          }}
                          className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-200 flex items-center justify-between border ${
                            isActive
                              ? 'bg-[#E85D04] text-white border-transparent shadow-[0_4px_15px_rgba(232,93,4,0.35)] scale-102'
                              : 'border-white/5 text-[#BDBDBD] bg-white/5 hover:border-white/10 hover:text-white'
                          }`}
                        >
                          <span>{cat.label}</span>
                          {isActive ? (
                            <Check className="w-4 h-4 text-white" />
                          ) : (
                            <ArrowRight className="w-3.5 h-3.5 text-white/30" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Drawer Footer info */}
              <div className="pt-6 border-t border-white/5 mt-8 text-center">
                <span className="block text-[10px] font-mono uppercase tracking-widest text-white/40">
                  Filter Coffee House
                </span>
                <span className="block text-xs font-light text-[#BDBDBD] mt-1">
                  Deliciously Authentic.
                </span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 4. PREMIUM HERO SECTION */}
      <section id="hero" className="relative flex items-center justify-center pt-28 pb-6 px-4 md:px-8 overflow-hidden">
        {/* Soft radial glow backdrops to mimic high contrast studio lighting */}
        <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-[#E85D04]/10 blur-[130px] rounded-full pointer-events-none animate-pulse-glow" />
        <div className="absolute bottom-[10%] left-[5%] w-[450px] h-[450px] bg-[#6F4E37]/8 blur-[120px] rounded-full pointer-events-none animate-pulse-glow" style={{ animationDelay: '-3s' }} />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
          
          {/* Left Text */}
          <div className="lg:col-span-6 text-center lg:text-left flex flex-col justify-center">

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 flex flex-col items-center lg:items-start"
            >
              <FCHLogo size="lg" showLines />
              <p className="text-base sm:text-lg md:text-xl tracking-wide text-[#E85D04] font-black mt-3 text-center lg:text-left">
                ನಮಸ್ಕಾರ  ಬೆಂಗಳೂರು
              </p>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-sans text-sm sm:text-base text-[#BDBDBD] max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed font-light"
            >
              Freshly brewed filter coffee, handcrafted beverages, tasty snacks, and creamy softies—made to brighten every moment.
            </motion.p>

          </div>

          {/* Right Image Splash (Stunning filter coffee cup splash with macarons & beans) */}
          <div className="lg:col-span-6 relative flex flex-col justify-center items-center gap-8">
            {/* Spinning background outline decor */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-[320px] h-[320px] md:w-[420px] md:h-[420px] rounded-full border border-dashed border-[#E85D04]/10 animate-spin-slow pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full border border-double border-[#6F4E37]/10 animate-reverse-spin pointer-events-none" />

            {/* Central cup composition with parallax y, floating, and slow infinite zooming */}
            <motion.div 
              style={{ y: heroY }}
              className="relative w-[280px] h-[360px] sm:w-[320px] sm:h-[420px] z-10"
            >
              <motion.div 
                className="w-full h-full rounded-[2.5rem] overflow-hidden p-2.5 bg-white/5 border border-white/10 shadow-2xl group/hero"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <motion.img 
                  src="https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/ChatGPT_Image_Jul_7_2026_01_00_26_PM_v9mozu" 
                  alt="FCH Specialty Filter Coffee" 
                  className="w-full h-full object-cover rounded-[2rem]"
                  referrerPolicy="no-referrer"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
            </motion.div>

            {/* VIEW MENU Button positioned beautifully downside the cup */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="z-20 relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a 
                href="#menu" 
                className="inline-block px-10 py-4 rounded-full bg-[#F5E6D3] text-[#0B0B0B] font-bold text-xs uppercase tracking-widest hover:bg-white hover:shadow-[0_0_35px_rgba(245,230,211,0.4)] transition-all duration-300 shadow-xl"
              >
                VIEW MENU
              </a>
            </motion.div>

            {/* Floating macarons / coffee beans style visual ornaments */}
            <motion.div 
              className="absolute top-10 left-6 z-20 text-3xl select-none"
              animate={{ y: [0, 8, 0], rotate: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              🫘
            </motion.div>
            <motion.div 
              className="absolute bottom-28 -right-4 z-20 text-3xl select-none"
              animate={{ y: [0, -8, 0], rotate: [0, -15, 0] }}
              transition={{ duration: 4.5, repeat: Infinity }}
            >
              🍦
            </motion.div>
          </div>

        </div>
      </section>



      {/* 6. COMPACT SIGNATURE MENU ("Меню, от которого тепло на душе") */}
      <section id="menu" className="pt-8 pb-24 px-4 md:px-8 bg-[#0B0B0B] relative overflow-hidden">
        {/* Soft floating iPhone glass ambient glow spots */}
        <div className="absolute top-[20%] left-[15%] w-[450px] h-[450px] bg-[#E85D04]/8 blur-[130px] rounded-full pointer-events-none animate-pulse-glow" />
        <div className="absolute bottom-[20%] right-[15%] w-[400px] h-[400px] bg-[#6F4E37]/10 blur-[120px] rounded-full pointer-events-none animate-pulse-glow" style={{ animationDelay: '-4s' }} />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
          
          {/* Heading */}
          <div className="mb-8">
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Menu That Warms Your Soul
            </h2>
            <div className="w-16 h-[2px] bg-[#E85D04] mt-4" />
          </div>

          {/* Top Category Switcher */}
          <div className="mb-10">
            <div className="flex flex-wrap gap-2 md:gap-2.5">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.key;
                return (
                  <button
                    key={`top-${cat.key}`}
                    onClick={() => {
                      setActiveCategory(cat.key);
                      setShowAllItems(false);
                    }}
                    className={`relative px-4.5 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all duration-300 cursor-pointer overflow-hidden hover:scale-105 active:scale-95 ${
                      isActive
                        ? 'border-transparent text-white'
                        : 'border-white/5 text-[#BDBDBD] bg-white/5 hover:border-white/10 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeCategoryTop"
                        className="absolute inset-0 bg-[#E85D04] -z-10 shadow-[0_4px_20px_rgba(232,93,4,0.3)]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Menu items Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4 lg:gap-5">
            {filteredMenuItems.slice(0, showAllItems ? undefined : 12).map((item) => {
              const isFav = favourites.includes(item.id);
              return (
                <motion.div 
                  key={item.id}
                  whileHover={{ 
                    y: -8,
                    scale: 1.03,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.7), 0 0 25px rgba(232,93,4,0.18)",
                    borderColor: "rgba(232,93,4,0.3)"
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="rounded-[1.25rem] overflow-hidden glass-card p-3 md:p-4 flex flex-col relative group h-full justify-between transition-colors duration-300"
                >
                  {/* Favourite Icon - Absolute Top Right over card */}
                  <button 
                    onClick={() => toggleFavourite(item.id, item.name)}
                    className="absolute top-5 right-5 z-20 p-1.5 md:p-2 rounded-full bg-black/60 backdrop-blur-md text-white hover:text-red-500 transition-colors border border-white/10"
                    aria-label="Add to favourites"
                  >
                    <Heart className={`w-3 h-3 ${isFav ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                  </button>

                  {/* Image Container with Zoom effect (1:1 aspect square) */}
                  <div className="aspect-square rounded-xl overflow-hidden mb-3 relative bg-white/[0.02]">
                    <ImageWithLoader 
                      src={item.imagePlaceholder} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  {/* Card Info and Action Layout */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      {/* Badge if exists, else category tag */}
                      <span className="text-[8px] font-mono font-bold uppercase tracking-wider text-[#E85D04] block mb-1">
                        {item.badge || item.category.replace('-', ' ')}
                      </span>
                      {/* Product Name */}
                      <h3 className="font-serif text-xs md:text-sm font-bold text-white tracking-wide leading-tight line-clamp-1 mb-1">
                        {item.name}
                      </h3>
                      {/* Short Subtitle (Truncated Description) */}
                      {item.description ? (
                        <p className="text-[10px] text-[#BDBDBD] font-light leading-snug line-clamp-1 mb-2">
                          {item.description}
                        </p>
                      ) : (
                        <p className="text-[10px] text-white/30 font-light leading-snug line-clamp-1 mb-2">
                          Premium Brew
                        </p>
                      )}
                    </div>

                    <div>
                      {/* Segmented Size Selector if Available */}
                      {item.prices ? (
                        <div className="grid grid-cols-2 bg-white/[0.04] border border-white/10 rounded-lg p-0.5 gap-1 mb-2.5">
                          {(['Mini', 'Regular'] as const).map((sz) => {
                            const isSel = (selectedSizes[item.id] || 'Regular') === sz;
                            return (
                              <button
                                key={sz}
                                type="button"
                                onClick={() => setSelectedSizes(prev => ({ ...prev, [item.id]: sz }))}
                                className={`py-0.5 text-[8px] font-bold uppercase tracking-wider rounded-md transition-all ${
                                  isSel
                                    ? 'bg-[#E85D04] text-white shadow-sm'
                                    : 'text-white/40 hover:text-white/70'
                                }`}
                              >
                                {sz}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        /* Empty Spacer with exact same height to align layout */
                        <div className="h-[22px] mb-2.5" />
                      )}

                      {/* Bottom Price Row - Clean & Centered */}
                      <div className="flex flex-col items-center justify-center pt-2 border-t border-white/5 text-center w-full">
                        <span className="text-[8px] uppercase font-mono tracking-widest text-[#BDBDBD]/40 mb-0.5">PRICE</span>
                        <span className="font-mono text-xs md:text-sm font-bold text-white">
                          ₹{item.prices ? item.prices[selectedSizes[item.id] || 'Regular'] : item.price}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Show More / Show Less CTA */}
          {filteredMenuItems.length > 9 && (
            <div className="mt-12 flex justify-center border-t border-white/5 pt-8">
              <button 
                onClick={() => setShowAllItems(!showAllItems)}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs uppercase tracking-widest font-bold text-[#F5E6D3] hover:text-[#E85D04] transition-all"
              >
                {showAllItems ? (
                  <>
                    Show Less
                    <ChevronUp className="w-4 h-4 text-[#E85D04]" />
                  </>
                ) : (
                  <>
                    Show All {filteredMenuItems.length} Items
                    <ChevronDown className="w-4 h-4 text-[#E85D04]" />
                  </>
                )}
              </button>
            </div>
          )}

          {/* Bottom Category Switcher */}
          <div className="mt-16 pt-10 border-t border-white/5 text-center">
            <span className="block text-[10px] font-mono uppercase tracking-widest text-[#BDBDBD]/60 mb-5">
              Done browsing? Switch to another category
            </span>
            <div className="flex flex-wrap justify-center items-center gap-2.5 max-w-3xl mx-auto">
              {categories.map((cat) => (
                <button
                  key={`bottom-${cat.key}`}
                  onClick={() => {
                    setActiveCategory(cat.key);
                    setShowAllItems(false);
                    const menuSec = document.getElementById('menu');
                    if (menuSec) {
                      menuSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className={`px-4.5 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all duration-300 ${
                    activeCategory === cat.key
                      ? 'bg-[#E85D04] border-transparent text-white shadow-[0_4px_20px_rgba(232,93,4,0.25)] scale-105'
                      : 'border-white/5 text-[#BDBDBD] bg-white/5 hover:border-white/10 hover:text-white hover:scale-102'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          </motion.div>
        </div>
      </section>

      {/* Rate Us on Google Section (Glassy Look with Premium Looping Animations) */}
      <section className="py-20 px-4 md:px-8 bg-[#0B0B0B] relative overflow-hidden border-t border-white/5">
        {/* Soft floating glow spots in background */}
        <div className="absolute top-1/2 left-1/3 w-[350px] h-[350px] bg-[#E85D04]/5 blur-[120px] rounded-full pointer-events-none animate-pulse-glow" style={{ animationDuration: '9s' }} />
        <div className="absolute top-1/3 right-1/3 w-[250px] h-[250px] bg-[#6F4E37]/10 blur-[100px] rounded-full pointer-events-none animate-pulse-glow" style={{ animationDuration: '11s', animationDelay: '2s' }} />
        
        <div className="max-w-3xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="rounded-[2.5rem] glass-card p-8 md:p-14 shadow-[0_25px_60px_rgba(0,0,0,0.85)] relative overflow-hidden group border border-white/10"
          >
            {/* Elegant looping vector glass rings visible through the frosted surface */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[2.5rem] opacity-40">
              <motion.div 
                className="absolute -top-1/4 -left-1/4 w-[150%] h-[150%] border border-white/[0.04] rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute -bottom-1/4 -right-1/4 w-[130%] h-[130%] border border-dashed border-white/[0.03] rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
              />
            </div>

            {/* Glossy shine glass reflection sweep loop */}
            <div className="absolute inset-y-0 left-0 w-[50%] h-full bg-gradient-to-r from-transparent via-white/[0.12] to-transparent pointer-events-none animate-shine-sweep" />

            {/* Subtle premium card hover glow color shift */}
            <div className="absolute inset-0 bg-[#E85D04]/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* ⭐⭐⭐⭐⭐ Five Gold Stars with spring wave entrance */}
            <div className="flex justify-center gap-2 mb-6 relative z-10">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.3 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 220, damping: 14 }}
                  whileHover={{ scale: 1.25, rotate: 12 }}
                  className="cursor-pointer"
                >
                  <Star className="w-6 h-6 md:w-7 md:h-7 text-amber-400 fill-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]" />
                </motion.div>
              ))}
            </div>

            {/* Heading */}
            <h3 className="font-serif text-2xl md:text-4xl font-extrabold text-white mb-4 tracking-wide relative z-10 leading-tight">
              Love Our Coffee?
            </h3>

            {/* Subheading */}
            <p className="text-sm md:text-base text-[#D4D4D4] font-light max-w-lg mx-auto mb-10 leading-relaxed relative z-10">
              Your feedback means a lot to us. Please take a moment to rate and review us on Google.
            </p>

            {/* Button */}
            <div className="relative z-10">
              <motion.a
                href="https://www.google.com/search?sca_esv=fb771978cd7fbbec&sxsrf=APpeQntYO87cMrU_vcEQ9SOsybqEbMBoSw:1783422931391&si=APenkKm7iecQ4G6P-TsbSMFKIQtv3EFIqRAFw-i8uEbk55Z-_y7GZ7WraxvqqmwYtTd-8KsB29nn9HUbpqYMQzQ0HpZi6EAhpoVUnvE_UWsaKx6KFNxHo6SQ6SMfGaR8GnRTde8zDhwUlLTDQv3uaKNiZqZp86AvN5h-oXBI4BV3iR4y-CoNFfU%3D&q=Filter+Coffee+House+-+Kumaraswamy+Layout+Reviews&sa=X&ved=2ahUKEwjV5LySuMCVAxWKbmwGHZV6GWYQ0bkNegQIMhAF&biw=1360&bih=599&dpr=1"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 15px 35px rgba(232,93,4,0.45)",
                }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2.5 px-10 py-4.5 rounded-full bg-[#E85D04] hover:bg-[#ff6d0a] text-white text-xs md:text-sm font-bold uppercase tracking-widest transition-colors duration-300 shadow-xl shadow-[#E85D04]/20 cursor-pointer"
              >
                <span>⭐ Rate Us on Google</span>
              </motion.a>
            </div>

            {/* Small support line */}
            <p className="text-xs text-[#BDBDBD]/50 mt-8 font-light uppercase tracking-widest relative z-10">
              Thank you for supporting Filter Coffee House ❤️
            </p>
          </motion.div>
        </div>
      </section>

      {/* 7. REVOLUTIONARY SPLIT FOOTER & CONTACT (Exactly like layout image) */}
      <footer id="contact" className="py-20 px-4 md:px-8 bg-[#0D0D0D] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-16"
          >
          
          {/* Left Side: Coffee Shop Details */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-extrabold tracking-tight text-[#F5E6D3] mb-6">
                Cafe Details
              </h2>
              
              {/* Working Hours & Contact info */}
              <div className="space-y-6 mb-8 text-[#BDBDBD]">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#E85D04] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-mono uppercase tracking-wider text-white">Cafe Timings</span>
                    {CAFE_CONFIG.workingHours.map((wh, idx) => (
                      <span key={idx} className="text-sm font-light block mt-1">
                        {wh.days} — {wh.hours}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#E85D04] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-mono uppercase tracking-wider text-white">Phone Number</span>
                    <a href={`tel:${CAFE_CONFIG.phone}`} className="text-sm font-medium text-white hover:text-[#E85D04] transition-colors block mt-1">
                      {CAFE_CONFIG.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E85D04] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-mono uppercase tracking-wider text-white">Address</span>
                    <span className="text-sm font-light block mt-1">{CAFE_CONFIG.address}</span>
                  </div>
                </div>
              </div>

              {/* Social icons */}
              <div className="flex items-center gap-3">
                <a 
                  href={CAFE_CONFIG.instagramUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white border border-white/10 transition-colors"
                  aria-label="Instagram Link"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Trademark credit */}
            <div className="pt-12 border-t border-white/5 mt-12">
              <FCHLogo size="sm" showLines className="mb-2" />
              <p className="text-[10px] text-[#BDBDBD]/50 mt-1 uppercase tracking-widest">
                © 2026 Filter Coffee House • Designed with ❤️
              </p>
            </div>
          </div>

          {/* Right Side: Feedback Contact Panel */}
          <div className="lg:col-span-6 bg-white/[0.01] border border-white/5 p-8 rounded-[2rem] flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-xl font-bold text-white mb-2 tracking-wide">
                Any Feedback? Please Share!
              </h3>
              <p className="text-xs text-[#BDBDBD] font-light mb-6 leading-relaxed">
                We love hearing from you! Write your thoughts below and share them with us directly via WhatsApp or Email.
              </p>

              <div className="space-y-4">
                <textarea 
                  placeholder="Type your feedback or suggestions here..." 
                  rows={4}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  className="w-full bg-[#0B0B0B] border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white placeholder-[#BDBDBD]/40 focus:outline-none focus:border-[#E85D04]/50 transition-colors resize-none"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <button 
                    onClick={() => {
                      const msg = feedbackText.trim() || "Hi! I wanted to share some feedback.";
                      window.open(`https://wa.me/${CAFE_CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
                    }}
                    className="py-3.5 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/20 text-[#25D366] text-[10px] font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Share on WhatsApp
                  </button>

                  <button 
                    onClick={() => {
                      const body = feedbackText.trim() || "Hi! I wanted to share some feedback.";
                      window.open(`mailto:${CAFE_CONFIG.email}?subject=Feedback%20for%20Filter%20Coffee%20House&body=${encodeURIComponent(body)}`, '_blank');
                    }}
                    className="py-3.5 rounded-xl bg-[#E85D04]/10 hover:bg-[#E85D04]/20 border border-[#E85D04]/20 text-[#E85D04] text-[10px] font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Share via Email
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 space-y-2.5 text-[11px] text-[#BDBDBD]/70">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E85D04]" />
                <span>Email Us directly: <a href={`mailto:${CAFE_CONFIG.email}`} className="text-white hover:text-[#E85D04] underline transition-colors">{CAFE_CONFIG.email}</a></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                <span>WhatsApp: <a href={`https://wa.me/${CAFE_CONFIG.whatsapp}`} target="_blank" rel="noreferrer" className="text-white hover:text-[#25D366] underline transition-colors">{CAFE_CONFIG.phone}</a></span>
              </div>
            </div>
          </div>

          </motion.div>
        </div>
      </footer>



      {/* 9. FULL MENU CATEGORY MODAL ("СМОТРЕТЬ ПОЛНОСТЬЮ" action) */}
      <AnimatePresence>
        {isMenuModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuModalOpen(false)}
            />

            {/* Modal Box */}
            <motion.div 
              className="relative w-full max-w-5xl h-[85vh] glass-card-solid rounded-[2.5rem] flex flex-col overflow-hidden z-10"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsMenuModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#BDBDBD] hover:text-white transition-colors border border-white/15 z-20"
                aria-label="Close Modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Title & Category Tabs */}
              <div className="p-6 md:p-8 border-b border-white/10 bg-white/[0.02]">
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-6">Full FCH Menu</h3>
                
                {/* Horizontal Scrolling category selectors */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                  {categories.map((cat) => {
                    const isActive = activeCategory === cat.key;
                    return (
                      <button
                        key={cat.key}
                        onClick={() => setActiveCategory(cat.key)}
                        className={`relative px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border whitespace-nowrap transition-all hover:scale-105 active:scale-95 ${
                          isActive
                            ? 'border-transparent text-white'
                            : 'border-white/10 text-[#BDBDBD] bg-white/5 hover:border-white/20'
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="activeCategoryModal"
                            className="absolute inset-0 bg-[#E85D04] -z-10"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        )}
                        <span className="relative z-10">{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Menu items Grid */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {filteredMenuItems.map((item) => {
                    const isFav = favourites.includes(item.id);
                    return (
                      <div 
                        key={item.id}
                        className="glass-card rounded-[2rem] p-5 flex flex-col justify-between relative group hover:border-[#E85D04]/30 transition-all duration-300"
                      >
                        {/* Favorite button */}
                        <button 
                          onClick={() => toggleFavourite(item.id, item.name)}
                          className="absolute top-6 right-6 z-10 p-2 rounded-full bg-black/60 text-white hover:text-red-500 transition-colors"
                        >
                          <Heart className={`w-3 h-3 ${isFav ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                        </button>

                        <div>
                          <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4 relative bg-white/[0.02]">
                            <ImageWithLoader 
                              src={item.imagePlaceholder} 
                              alt={item.name} 
                              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                            />
                          </div>
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-serif text-sm font-bold text-white truncate pr-2">{item.name}</h4>
                            {item.badge && (
                              <span className="px-2 py-0.5 rounded-full bg-[#E85D04]/10 text-[#E85D04] text-[7px] font-mono font-bold uppercase whitespace-nowrap">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          {item.description && (
                            <p className="text-[11px] text-[#BDBDBD] font-light leading-relaxed mb-4 line-clamp-2">
                              {item.description}
                            </p>
                          )}

                          {/* Size Selector for Dual Pricing */}
                          {item.prices && (
                            <div className="flex gap-1.5 mb-3">
                              {(['Mini', 'Regular'] as const).map((sz) => {
                                const isSel = (selectedSizes[item.id] || 'Regular') === sz;
                                return (
                                  <button
                                    key={sz}
                                    type="button"
                                    onClick={() => setSelectedSizes(prev => ({ ...prev, [item.id]: sz }))}
                                    className={`flex-1 py-1 rounded-lg text-[8px] font-bold uppercase tracking-wider border transition-all ${
                                      isSel
                                        ? 'bg-[#E85D04]/20 border-[#E85D04] text-[#E85D04]'
                                        : 'border-white/5 text-white/50 bg-white/[0.01] hover:border-white/10'
                                    }`}
                                  >
                                    {sz} (₹{item.prices[sz]})
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-2">
                          <span className="text-[10px] uppercase font-mono tracking-wider text-[#BDBDBD]/60">Price</span>
                          <span className="font-mono text-sm font-bold text-[#F5E6D3]">
                            ₹{item.prices ? item.prices[selectedSizes[item.id] || 'Regular'] : item.price}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-white/5 bg-[#090909] flex items-center justify-end">
                <button 
                  onClick={() => setIsMenuModalOpen(false)}
                  className="px-8 py-3 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 text-[10px] font-bold uppercase tracking-widest transition-all"
                >
                  Close Menu
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      </motion.div>

    </div>
  );
}
