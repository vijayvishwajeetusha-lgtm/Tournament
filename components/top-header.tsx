"use client";

import { Mail, Phone, MapPin, Facebook, Instagram } from "lucide-react";
import Link from "next/link";

export function TopHeader() {
  return (
    <div className="bg-primary text-primary-foreground py-2 text-sm">
      <div className="container mx-auto px-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-4 md:gap-6">
          <a
            href="mailto:info@t10tbca.in"
            className="flex items-center gap-1 hover:opacity-80 transition-opacity"
          >
            <Mail className="h-4 w-4" />
            <span className="hidden sm:inline">info@t10tbca.in</span>
          </a>
          <a
            href="tel:+919876543210"
            className="flex items-center gap-1 hover:opacity-80 transition-opacity"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">+91 98765 43210</span>
          </a>
          <span className="hidden md:flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>New Delhi, India</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="https://facebook.com/t10tbca"
            target="_blank"
            className="hover:opacity-80 transition-opacity"
            aria-label="Facebook"
          >
            <Facebook className="h-4 w-4" />
          </Link>
          <Link
            href="https://instagram.com/t10tbca"
            target="_blank"
            className="hover:opacity-80 transition-opacity"
            aria-label="Instagram"
          >
            <Instagram className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
