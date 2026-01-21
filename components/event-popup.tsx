"use client";

import { useEffect, useState } from "react";
import { X, Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location: string;
}

export function EventPopup() {
  const [event, setEvent] = useState<Event | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from("events")
        .select("*")
        .eq("is_active", true)
        .gte("event_date", new Date().toISOString())
        .order("event_date", { ascending: true })
        .limit(1)
        .single();

      if (data) {
        setEvent(data);
        // Show popup after a delay
        setTimeout(() => setIsVisible(true), 2000);
      }
    };

    // Check if popup was closed recently
    const popupClosed = sessionStorage.getItem("eventPopupClosed");
    if (!popupClosed) {
      fetchEvent();
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem("eventPopupClosed", "true");
  };

  if (!event || !isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-card rounded-xl shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="bg-primary p-4 text-primary-foreground relative">
          <button
            onClick={handleClose}
            className="absolute top-2 right-2 p-1 hover:bg-primary-foreground/20 rounded-full transition-colors"
            aria-label="Close popup"
          >
            <X className="h-5 w-5" />
          </button>
          <span className="text-xs font-medium uppercase tracking-wider opacity-90">
            Upcoming Event
          </span>
          <h3 className="text-xl font-bold mt-1">{event.title}</h3>
        </div>
        <div className="p-6">
          <p className="text-muted-foreground text-sm mb-4">{event.description}</p>
          <div className="space-y-2 mb-6">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-primary" />
              <span>
                {new Date(event.event_date).toLocaleDateString("en-IN", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-primary" />
              <span>{event.location}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <Link href="/register" className="flex-1">
              <Button className="w-full">Register Now</Button>
            </Link>
            <Button variant="outline" onClick={handleClose}>
              Maybe Later
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
