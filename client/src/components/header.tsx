import { useState } from "react";
import { Menu, X, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoPath from "@assets/20250827_1547_High-Tech WiFi Logo_simple_compose_01k3n7vdvwfygaf8dmcghyv5bk_1756280987233.png";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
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
          </div>

          <nav className="hidden md:flex items-center space-x-6">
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
