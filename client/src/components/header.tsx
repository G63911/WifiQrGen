import { useState } from "react";
import { Menu, X, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { trackEvent } from "@/lib/analytics";
import logoPath from "@assets/20250827_1547_High-Tech WiFi Logo_simple_compose_01k3n7vdvwfygaf8dmcghyv5bk_1756280987233.png";

export function Header() {
  const [dark,setDark]=useState(()=>document.documentElement.classList.contains("dark"));
  const toggleTheme=()=>{const next=!dark;setDark(next);document.documentElement.classList.toggle("dark",next);try{localStorage.setItem("wifi-theme",next?"dark":"light")}catch{}};
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

  const scrollToSection = (sectionId: string) => {
    // Track section navigation
    trackEvent('navigate', 'navigation', sectionId);
    
    // If not on home page, navigate to home first
    if (location !== '/') {
      setLocation('/', { replace: false });
      // Wait for navigation to complete, then scroll
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      // On home page, just scroll
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const handleHomeClick = () => {
    // Track home navigation
    trackEvent('navigate', 'navigation', 'home');
    
    // Always navigate to home and scroll to top
    setLocation('/', { replace: false });
    // Scroll to top of page
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button onClick={handleHomeClick} className="flex items-center space-x-3 hover:opacity-80 transition-opacity" data-testid="link-home">
            <div className="w-12 h-12 relative">
              <img
                src={logoPath}
                alt="WiFi Generator Logo"
                className="w-full h-full object-contain tech-glow"
                data-testid="header-logo"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                WiFi Generator
              </h1>
              <p className="text-sm text-muted-foreground">Secure QR Code Creation</p>
            </div>
          </button>

          <nav className="hidden md:flex items-center space-x-6"><a href="/wifi-qr-code-scanner" className="text-primary">Scanner</a><a href="/wifi-sign-generator" className="text-primary">Print signs</a>
            <button 
              onClick={handleHomeClick}
              className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-home"
            >
              <Home size={16} />
              <span>Home</span>
            </button>
            <button
              onClick={() => scrollToSection('features')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-features"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-how-it-works"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('support')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-support"
            >
              Support
            </button>
          </nav>

          <button type="button" onClick={toggleTheme} className="border rounded-lg px-2 py-1 text-sm" aria-label="Toggle color theme">{dark?"Light":"Dark"}</button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-border">
            <nav className="flex flex-col space-y-4">
              <button 
                onClick={handleHomeClick}
                className="flex items-center space-x-2 text-left text-muted-foreground hover:text-primary transition-colors"
                data-testid="nav-mobile-home"
              >
                <Home size={16} />
                <span>Home</span>
              </button>
              <button
                onClick={() => scrollToSection('features')}
                className="text-left text-muted-foreground hover:text-primary transition-colors"
                data-testid="nav-mobile-features"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="text-left text-muted-foreground hover:text-primary transition-colors"
                data-testid="nav-mobile-how-it-works"
              >
                How It Works
              </button>
              <button
                onClick={() => scrollToSection('support')}
                className="text-left text-muted-foreground hover:text-primary transition-colors"
                data-testid="nav-mobile-support"
              >
                Support
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
