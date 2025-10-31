import { Phone, Mail, MapPin, Facebook, Instagram, Clock } from "lucide-react";
import logo from "@/assets/logo.jpg";

const Footer = () => {
  return (
    <footer className="bg-secondary text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo & About */}
          <div>
            <img src={logo} alt="Lui Heavenly Touch Spa" className="h-20 w-auto mb-4 brightness-0 invert" />
            <p className="text-white/80 text-sm leading-relaxed">
              "Give Your Body The Touch It Deserves"
            </p>
            <p className="text-white/70 text-sm mt-3">
              Walvis Bay's premier wellness and beauty spa dedicated to providing relaxation and rejuvenation treatments.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <a href="tel:0857523688" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                <span>0857523688</span>
              </a>
              <a href="tel:0816969778" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                <span>081 696 9778</span>
              </a>
              <a href="mailto:inoluiseianna@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                <span>inoluiseianna@gmail.com</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>3553, Nangolo Mbumba Drive, Walvis Bay</span>
              </div>
            </div>
          </div>

          {/* Hours & Social */}
          <div>
            <h3 className="text-lg font-bold mb-4">Opening Hours</h3>
            <div className="flex items-start gap-2 text-sm mb-4">
              <Clock className="w-4 h-4 mt-1" />
              <div>
                <p>Monday - Saturday</p>
                <p className="text-white/70">By Appointment</p>
              </div>
            </div>
            
            <h4 className="font-semibold mb-3 mt-6">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://facebook.com/LuiHeavenlyTouchSpaCoasta"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/LuiHeavenlyTouchSpaCoasta"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 mt-6 text-center text-sm text-white/70">
          <p>&copy; {new Date().getFullYear()} Lui Heavenly Touch Spa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;