import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ThemeToggle } from "./theme-provider";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold gradient-text" data-testid="link-home">
              IH
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection("home")} 
                className="hover:text-primary-500 transition-colors cursor-pointer"
                data-testid="link-home-section"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")} 
                className="hover:text-primary-500 transition-colors cursor-pointer"
                data-testid="link-about-section"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("projects")} 
                className="hover:text-primary-500 transition-colors cursor-pointer"
                data-testid="link-projects-section"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollToSection("blog")} 
                className="hover:text-primary-500 transition-colors cursor-pointer"
                data-testid="link-blog-section"
              >
                Blog
              </button>
              <button 
                onClick={() => scrollToSection("contact")} 
                className="hover:text-primary-500 transition-colors cursor-pointer"
                data-testid="link-contact-section"
              >
                Contact
              </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Button
              variant="outline"
              size="sm"
              className="md:hidden p-2 bg-slate-800 hover:bg-slate-700 border-slate-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button 
                onClick={() => scrollToSection("home")} 
                className="block px-3 py-2 text-base font-medium hover:text-primary-500 transition-colors w-full text-left"
                data-testid="link-mobile-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")} 
                className="block px-3 py-2 text-base font-medium hover:text-primary-500 transition-colors w-full text-left"
                data-testid="link-mobile-about"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("projects")} 
                className="block px-3 py-2 text-base font-medium hover:text-primary-500 transition-colors w-full text-left"
                data-testid="link-mobile-projects"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollToSection("blog")} 
                className="block px-3 py-2 text-base font-medium hover:text-primary-500 transition-colors w-full text-left"
                data-testid="link-mobile-blog"
              >
                Blog
              </button>
              <button 
                onClick={() => scrollToSection("contact")} 
                className="block px-3 py-2 text-base font-medium hover:text-primary-500 transition-colors w-full text-left"
                data-testid="link-mobile-contact"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
