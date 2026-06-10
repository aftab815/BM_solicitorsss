import { Mail, Phone, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { motion } from "motion/react";

export function TopBar() {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-primary text-white py-1 sm:py-2 border-b border-accent/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-row justify-between items-center gap-2 sm:gap-4">
          {/* Left Side - Contact Info */}
          <div className="flex items-center gap-2 sm:gap-6 text-xs sm:text-sm flex-wrap">
            <a
              href="mailto:info@bmsolicitor.pk"
              className="flex items-center gap-1 sm:gap-2 hover:text-accent transition-colors"
            >
              <Mail className="w-4 h-4 flex-shrink-0" />
              <span className="hidden sm:inline">info@bmsolicitor.pk</span>
            </a>
            <a
              href="tel:+92-XXX-XXXXXXX"
              className="flex items-center gap-1 sm:gap-2 hover:text-accent transition-colors"
            >
              <Phone className="w-4 h-4 flex-shrink-0" />
              <span className="hidden sm:inline">+92-XXX-XXXXXXX</span>
            </a>
          </div>

          {/* Right Side - Social Icons */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <span className="text-xs text-white/60 mr-1 hidden sm:inline">Follow Us:</span>
            <motion.a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Facebook className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Twitter className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Linkedin className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Instagram className="w-4 h-4" />
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
