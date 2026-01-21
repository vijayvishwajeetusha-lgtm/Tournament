import { TopHeader } from "@/components/top-header";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Target, Eye, Award, Users } from "lucide-react";

export const metadata = {
  title: "About Us - T10 TBCA",
  description:
    "Learn about T10 Tennis Ball Cricket Association of India and our mission to promote tennis ball cricket across the nation.",
};

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To establish T10 Tennis Ball Cricket as a recognized competitive sport across India, providing opportunities for players of all skill levels to participate in organized tournaments.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To create a nationwide network of cricket enthusiasts united by their passion for tennis ball cricket, fostering sportsmanship, fitness, and community building.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "We are committed to maintaining the highest standards in tournament organization, fair play, and player development at every level.",
  },
  {
    icon: Users,
    title: "Inclusivity",
    description:
      "We believe in making cricket accessible to everyone, regardless of their background, creating equal opportunities for all players across India.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopHeader />
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary py-20">
          <div className="container mx-auto px-4 text-center">
            <span className="inline-block bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-medium mb-4">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              T10 Tennis Ball Cricket Association of India
            </h1>
            <p className="text-primary-foreground/90 max-w-2xl mx-auto text-lg">
              Promoting the spirit of cricket through organized tennis ball tournaments
              across every state and territory of India.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-6 text-center">Our Story</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p className="mb-4">
                  T10 Tennis Ball Cricket Association of India was founded with a vision
                  to bring the excitement of competitive cricket to every corner of India.
                  We recognized that millions of cricket enthusiasts across the country
                  play tennis ball cricket in their localities, but lacked a formal
                  platform to showcase their talent.
                </p>
                <p className="mb-4">
                  Our association bridges this gap by organizing structured tournaments
                  at district, state, and national levels. We have established a network
                  of state secretaries who work tirelessly to identify and nurture talent
                  in their respective regions.
                </p>
                <p>
                  Today, we are proud to have presence in all 36 states and union
                  territories of India, with thousands of registered players competing
                  in our tournaments. Our commitment to fair play, sportsmanship, and
                  excellence continues to drive our growth and success.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">
              What Drives Us
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="bg-card rounded-xl p-6 shadow-md"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* T10 Format Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">
                Why T10 Format?
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-card rounded-xl p-6 border">
                  <h3 className="text-xl font-semibold mb-3 text-primary">
                    Fast-Paced Action
                  </h3>
                  <p className="text-muted-foreground">
                    Each match lasts only 10 overs per side, making it perfect for
                    players with busy schedules. The fast-paced nature keeps both
                    players and spectators engaged throughout.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 border">
                  <h3 className="text-xl font-semibold mb-3 text-primary">
                    More Opportunities
                  </h3>
                  <p className="text-muted-foreground">
                    The shorter format allows us to conduct more matches in a day,
                    giving players multiple opportunities to showcase their skills
                    and improve their game.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 border">
                  <h3 className="text-xl font-semibold mb-3 text-primary">
                    Accessible to All
                  </h3>
                  <p className="text-muted-foreground">
                    Tennis ball cricket requires minimal equipment and can be played
                    on any flat surface, making it accessible to players from all
                    economic backgrounds.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 border">
                  <h3 className="text-xl font-semibold mb-3 text-primary">
                    Skill Development
                  </h3>
                  <p className="text-muted-foreground">
                    The format encourages innovative shots, quick thinking, and
                    adaptability - skills that benefit players at all levels of
                    competitive cricket.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
