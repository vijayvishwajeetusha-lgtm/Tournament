"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    title: "T10 Tennis Ball Cricket",
    subtitle: "Association of India",
    description:
      "Join the fastest growing cricket format in India. Register now and be part of the T10 revolution!",
    cta: "Register as Player",
    ctaLink: "/register",
  },
  {
    title: "National Championship 2026",
    subtitle: "Coming Soon",
    description:
      "Compete against the best teams from across India in our prestigious national tournament.",
    cta: "Learn More",
    ctaLink: "/about",
  },
  {
    title: "Join Your State Team",
    subtitle: "Represent Your State",
    description:
      "Connect with your state secretary and become part of the official state cricket team.",
    cta: "Contact Us",
    ctaLink: "/contact",
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary/80">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full border-2 border-primary-foreground animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full border-2 border-primary-foreground animate-pulse delay-1000" />
        <div className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full border-2 border-primary-foreground animate-pulse delay-500" />
      </div>

      {/* Cricket Ball Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-primary-foreground/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          {slides.map((slide, index) => (
            <div
              key={slide.title}
              className={`transition-all duration-700 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8 absolute"
              }`}
            >
              {index === currentSlide && (
                <>
                  <span className="inline-block bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-medium mb-6">
                    {slide.subtitle}
                  </span>
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl leading-relaxed">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link href={slide.ctaLink}>
                      <Button
                        size="lg"
                        className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8"
                      >
                        {slide.cta}
                      </Button>
                    </Link>
                    <Link href="/about">
                      <Button
                        size="lg"
                        variant="outline"
                        className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 bg-transparent"
                      >
                        About Us
                      </Button>
                    </Link>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Slide Navigation */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5 text-primary-foreground" />
          </button>
          <div className="flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide
                    ? "bg-accent w-8"
                    : "bg-primary-foreground/40 hover:bg-primary-foreground/60"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          <button
            onClick={nextSlide}
            className="p-2 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5 text-primary-foreground" />
          </button>
        </div>
      </div>
    </section>
  );
}
