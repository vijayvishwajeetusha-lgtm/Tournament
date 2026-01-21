import { Trophy, Users, MapPin, Calendar } from "lucide-react";

const features = [
  {
    icon: Trophy,
    title: "National Tournaments",
    description:
      "Participate in state and national level T10 tennis ball cricket championships.",
  },
  {
    icon: Users,
    title: "Join Your State Team",
    description:
      "Connect with your state cricket association and represent your state at national events.",
  },
  {
    icon: MapPin,
    title: "Pan India Presence",
    description:
      "We have state secretaries and teams across all states and union territories of India.",
  },
  {
    icon: Calendar,
    title: "Regular Events",
    description:
      "Year-round tournaments and events at district, state, and national levels.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Why Join Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
            Be Part of the Cricket Revolution
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            T10 Tennis Ball Cricket Association of India provides a platform for cricket
            enthusiasts to showcase their talent at the highest level.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group bg-card rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <feature.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
