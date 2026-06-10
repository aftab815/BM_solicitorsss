import { Link } from "react-router";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { motion } from "motion/react";
import logo from "../../imports/image-2.png";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-primary via-primary to-primary text-white border-t border-accent/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 mb-4"
            >
              <img src={logo} alt="BM Solicitor" className="h-12 w-auto" />
              <div>
                <div className="text-xl font-bold">BM SOLICITOR</div>
                <div className="text-xs text-accent">(PVT) LIMITED</div>
              </div>
            </motion.div>
            <p className="text-white/80 text-sm leading-relaxed">
              Registered with Punjab Bar Council. Providing comprehensive legal services with integrity, professionalism, and dedication to our clients.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-accent">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-white/80 hover:text-accent text-sm transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/practice-areas" className="text-white/80 hover:text-accent text-sm transition-colors">
                  Practice Areas
                </Link>
              </li>
              <li>
                <Link to="/team" className="text-white/80 hover:text-accent text-sm transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/80 hover:text-accent text-sm transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-accent">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-white/80">
                <Phone className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                <span>+44 (0) 20 7123 4567</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-white/80">
                <Mail className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                <span>info@bmsolicitors.co.uk</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-white/80">
                <MapPin className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                <span>123 Legal Quarter, London, EC1A 1BB</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-accent">Office Hours</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                <div>
                  <div>Monday - Friday: 9:00 AM - 6:00 PM</div>
                  <div>Saturday: 10:00 AM - 2:00 PM</div>
                  <div>Sunday: Closed</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} BM SOLICITOR (PVT) LIMITED. All rights reserved. Registered with Punjab Bar Council.</p>
        </div>
      </div>
    </footer>
  );
}
