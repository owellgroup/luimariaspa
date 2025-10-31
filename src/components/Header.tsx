import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import logo from "@/assets/logo.jpg";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar - Contact & Social */}
      <div className="bg-primary text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between text-xs md:text-sm gap-2">
            <div className="flex flex-wrap items-center gap-3 md:gap-6">
              <a href="tel:0857523688" className="flex items-center gap-1 hover:opacity-80 transition-opacity">
                <Phone className="w-3 h-3 md:w-4 md:h-4" />
                <span>0857523688</span>
              </a>
              <a href="mailto:inoluiseianna@gmail.com" className="hidden sm:flex items-center gap-1 hover:opacity-80 transition-opacity">
                <Mail className="w-3 h-3 md:w-4 md:h-4" />
                <span>inoluiseianna@gmail.com</span>
              </a>
              <div className="hidden md:flex items-center gap-1">
                <MapPin className="w-3 h-3 md:w-4 md:h-4" />
                <span>Walvis Bay, Namibia</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com/LuiHeavenlyTouchSpaCoasta"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/LuiHeavenlyTouchSpaCoasta"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            <a href="/" className="flex items-center">
              <img src={logo} alt="Lui Heavenly Touch Spa" className="h-12 md:h-16 w-auto" />
            </a>
            
            <div className="flex items-center gap-4 md:gap-8">
              <a href="/" className="text-secondary hover:text-primary transition-colors font-medium">
                Home
              </a>
              <a href="/services" className="text-secondary hover:text-primary transition-colors font-medium">
                Services
              </a>
              <a href="/about" className="text-secondary hover:text-primary transition-colors font-medium">
                About
              </a>
              <a
                href="/booking"
                className="bg-primary text-white px-4 md:px-6 py-2 rounded-full hover:shadow-lg transition-all font-medium"
              >
                Book Now
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;