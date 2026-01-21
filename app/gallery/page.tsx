import { createClient } from "@/lib/supabase/server";
import { TopHeader } from "@/components/top-header";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { ImageIcon } from "lucide-react";

export const metadata = {
  title: "Gallery - T10 TBCA",
  description: "View photos from T10 Tennis Ball Cricket tournaments and events across India.",
};

export default async function GalleryPage() {
  const supabase = await createClient();

  const { data: images } = await supabase
    .from("gallery")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="min-h-screen flex flex-col">
      <TopHeader />
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary py-16">
          <div className="container mx-auto px-4 text-center">
            <span className="inline-block bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-medium mb-4">
              Memories
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Photo Gallery
            </h1>
            <p className="text-primary-foreground/90 max-w-xl mx-auto">
              Capturing the spirit of T10 Tennis Ball Cricket through memorable moments
              from our tournaments and events.
            </p>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            {images && images.length > 0 ? (
              <GalleryGrid images={images} />
            ) : (
              <div className="text-center py-16">
                <ImageIcon className="h-20 w-20 mx-auto text-muted-foreground mb-6" />
                <h2 className="text-2xl font-bold mb-2">Gallery Coming Soon</h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                  We are currently preparing our photo gallery. Check back soon to see
                  amazing moments from our tournaments and events!
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
