import { TopHeader } from "@/components/top-header";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { RegistrationForm } from "@/components/registration/registration-form";

export const metadata = {
  title: "Player Registration - T10 TBCA",
  description: "Register as a player for T10 Tennis Ball Cricket Association tournaments.",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopHeader />
      <Navbar />
      <main className="flex-1 py-12 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Join Us
              </span>
              <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
                Player Registration
              </h1>
              <p className="text-muted-foreground">
                Register to participate in T10 Tennis Ball Cricket tournaments across India.
                Fill in your details below and complete the payment to confirm your registration.
              </p>
            </div>

            <RegistrationForm />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
