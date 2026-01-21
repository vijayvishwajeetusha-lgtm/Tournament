import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">T10</span>
              </div>
              <div>
                <h3 className="font-bold">T10 TBCA</h3>
                <p className="text-xs opacity-70">Association of India</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              T10 Tennis Ball Cricket Association of India is dedicated to promoting
              and organizing tennis ball cricket tournaments across the nation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="opacity-80 hover:opacity-100 transition-opacity">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="opacity-80 hover:opacity-100 transition-opacity">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/register" className="opacity-80 hover:opacity-100 transition-opacity">
                  Player Registration
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="opacity-80 hover:opacity-100 transition-opacity">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-80 hover:opacity-100 transition-opacity">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="opacity-80">New Delhi, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+919876543210" className="opacity-80 hover:opacity-100">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:info@t10tbca.in" className="opacity-80 hover:opacity-100">
                  info@t10tbca.in
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Follow Us</h4>
            <div className="flex gap-4">
              <Link
                href="https://facebook.com/t10tbca"
                target="_blank"
                className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center hover:bg-primary transition-colors group"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 group-hover:text-primary-foreground transition-colors" />
              </Link>
              <Link
                href="https://instagram.com/t10tbca"
                target="_blank"
                className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center hover:bg-primary transition-colors group"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 group-hover:text-primary-foreground transition-colors" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-8 pt-8 text-center text-sm opacity-70">
          <p>
            &copy; {new Date().getFullYear()} T10 Tennis Ball Cricket Association of India.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
