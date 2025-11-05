import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { HomePage } from './components/pages/HomePage';
import { AboutPage } from './components/pages/AboutPage';
import { ServicesPage } from './components/pages/ServicesPage';
import { IndustriesPage } from './components/pages/IndustriesPage';
import { PortfolioPage } from './components/pages/PortfolioPage';
import { TechStackPage } from './components/pages/TechStackPage';
import { CareersPage } from './components/pages/CareersPage';
import { BlogPage } from './components/pages/BlogPage';
import { ContactPage } from './components/pages/ContactPage';
import { Toaster } from './components/ui/sonner';

type PageType = 'home' | 'about' | 'services' | 'industries' | 'portfolio' | 'tech-stack' | 'careers' | 'blog' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showChatWidget, setShowChatWidget] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Show chat widget after 10 seconds
    const timer = setTimeout(() => {
      setShowChatWidget(true);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as PageType);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'services':
        return <ServicesPage onNavigate={handleNavigate} />;
      case 'industries':
        return <IndustriesPage onNavigate={handleNavigate} />;
      case 'portfolio':
        return <PortfolioPage onNavigate={handleNavigate} />;
      case 'tech-stack':
        return <TechStackPage onNavigate={handleNavigate} />;
      case 'careers':
        return <CareersPage onNavigate={handleNavigate} />;
      case 'blog':
        return <BlogPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#F97316] origin-left z-[100]"
        style={{ scaleX }}
      />
      
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Floating "Let's Talk" CTA Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1, rotate: [0, -10, 10, -10, 0] }}
        whileTap={{ scale: 0.9 }}
        onClick={() => handleNavigate('contact')}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] text-white shadow-2xl hover:shadow-[#2563EB]/50 transition-shadow duration-300 flex items-center justify-center group"
        aria-label="Contact us"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <MessageCircle className="w-6 h-6 lg:w-7 lg:h-7" />
        </motion.div>
        <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#F97316] rounded-full flex items-center justify-center">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F97316] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#F97316]"></span>
        </span>
        
        {/* Tooltip */}
        <motion.span
          initial={{ opacity: 0, x: 10 }}
          whileHover={{ opacity: 1, x: 0 }}
          className="absolute right-full mr-3 px-4 py-2 bg-[#1F2937] text-white text-sm rounded-lg whitespace-nowrap pointer-events-none"
        >
          Let's Talk!
        </motion.span>
      </motion.button>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={scrollToTop}
            className="fixed bottom-8 left-8 z-50 w-12 h-12 rounded-full bg-white border-2 border-[#2563EB] text-[#2563EB] shadow-lg hover:bg-[#2563EB] hover:text-white transition-all duration-300 hover:scale-110 flex items-center justify-center"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Widget Popup (Placeholder) */}
      <AnimatePresence>
        {showChatWidget && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-28 right-8 z-40 bg-white rounded-2xl shadow-2xl p-6 max-w-sm"
          >
            <button
              onClick={() => setShowChatWidget(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xl">👋</span>
              </div>
              <div>
                <h4 className="text-[#1F2937] mb-1">Hi there!</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Have questions? We're here to help! Start a conversation with us.
                </p>
                <button
                  onClick={() => {
                    setShowChatWidget(false);
                    handleNavigate('contact');
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] text-white rounded-lg text-sm hover:shadow-lg transition-all duration-300"
                >
                  Start Chat
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Toaster />
    </div>
  );
}
