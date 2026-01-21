"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { ArrowRight, ImageIcon } from "lucide-react";

interface GalleryItem {
  id: string;
  title: string;
  image_url: string;
  category: string;
}

export function PhotoGalleryPreview() {
  const [images, setImages] = useState<GalleryItem[]>([]);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const fetchImages = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from("gallery")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(6);

      if (data && data.length > 0) {
        setImages(data);
      }
    };

    fetchImages();
  }, []);

  useEffect(() => {
    if (images.length === 0) return;
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
          <div>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Moments
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Tournament Gallery
            </h2>
          </div>
          <Link href="/gallery">
            <Button variant="outline" className="group bg-transparent">
              View All Photos
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        {images.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((image, index) => (
              <div
                key={image.id}
                className={`relative aspect-video rounded-xl overflow-hidden group cursor-pointer transition-all duration-500 ${
                  index === currentImage ? "ring-4 ring-primary shadow-xl scale-105" : ""
                }`}
                onClick={() => setCurrentImage(index)}
              >
                <img
                  src={image.image_url || "/placeholder.svg"}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-primary-foreground font-medium">{image.title}</p>
                    <p className="text-primary-foreground/70 text-sm capitalize">
                      {image.category}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-muted rounded-2xl p-12 text-center">
            <ImageIcon className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">Gallery Coming Soon</h3>
            <p className="text-muted-foreground">
              Tournament photos will be added here. Stay tuned!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
