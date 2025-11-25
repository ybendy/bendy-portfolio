import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigation = (id: string) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: "Start", id: "hero" },
    { label: "O mnie", id: "about" },
    { label: "Portfolio", id: "portfolio" },
    { label: "Kontakt", id: "contact" },
  ];

  const leftNavItems = navItems.slice(0, 2);
  const rightNavItems = navItems.slice(2);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Mobile Menu Button - Moved to left */}
            <button
              className="md:hidden text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center justify-center flex-1">
              <div className="flex items-center gap-10">
                {leftNavItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className="relative text-foreground hover:text-primary transition-colors group"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
                  </button>
                ))}
              </div>
              <button 
                onClick={() => {
                  window.scrollTo(0, 0);
                  window.location.reload();
                }}
                className="text-2xl font-bold text-foreground hover:text-primary transition-colors mx-10"
              >
                Bendy
              </button>
              <div className="flex items-center gap-10">
                {rightNavItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className="relative text-foreground hover:text-primary transition-colors group"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
                  </button>
                ))}
              </div>
            </div>

            {/* Empty div for spacing on mobile */}
            <div className="md:hidden"></div>

            {/* Bendy brand centered on mobile */}
            <div className="md:hidden absolute left-1/2 -translate-x-1/2">
              <button 
                onClick={() => {
                  window.scrollTo(0, 0);
                  window.location.reload();
                }}
                className="text-2xl font-bold text-foreground hover:text-primary transition-colors"
              >
                Bendy
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu - Slide-in Panel */}
      <div 
        className={`md:hidden fixed top-0 left-0 h-full w-64 bg-background/95 backdrop-blur-sm z-50 transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-end p-5">
          <button onClick={() => setIsMobileMenuOpen(false)}>
            <X className="w-6 h-6 text-foreground" />
          </button>
        </div>
        <div className="flex flex-col items-center gap-8 mt-10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              className="text-2xl text-foreground hover:text-primary transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      {isMobileMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;