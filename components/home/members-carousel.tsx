"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { ChevronLeft, ChevronRight, User } from "lucide-react";

interface Member {
  id: string;
  name: string;
  designation: string;
  photo_url: string | null;
  is_national: boolean;
}

export function MembersCarousel() {
  const [members, setMembers] = useState<Member[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchMembers = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from("association_members")
        .select("*")
        .eq("is_national", true)
        .order("display_order", { ascending: true });

      if (data) {
        setMembers(data);
      }
    };

    fetchMembers();
  }, []);

  useEffect(() => {
    if (members.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % members.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [members.length]);

  const nextMember = () => {
    setCurrentIndex((prev) => (prev + 1) % members.length);
  };

  const prevMember = () => {
    setCurrentIndex((prev) => (prev - 1 + members.length) % members.length);
  };

  if (members.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Leadership
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
            Our National Team
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Meet the dedicated leaders driving the growth of T10 Tennis Ball Cricket across India.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-8">
            <button
              onClick={prevMember}
              className="p-3 rounded-full bg-card shadow-md hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label="Previous member"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div className="flex-1 max-w-md">
              {members.map((member, index) => (
                <div
                  key={member.id}
                  className={`transition-all duration-500 ${
                    index === currentIndex
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-95 absolute"
                  }`}
                >
                  {index === currentIndex && (
                    <div className="bg-card rounded-2xl shadow-lg overflow-hidden">
                      <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        {member.photo_url ? (
                          <img
                            src={member.photo_url || "/placeholder.svg"}
                            alt={member.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center">
                            <User className="h-16 w-16 text-primary" />
                          </div>
                        )}
                      </div>
                      <div className="p-6 text-center">
                        <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                        <p className="text-primary font-medium">{member.designation}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={nextMember}
              className="p-3 rounded-full bg-card shadow-md hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label="Next member"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {members.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-primary w-6"
                    : "bg-primary/30 hover:bg-primary/50"
                }`}
                aria-label={`Go to member ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
