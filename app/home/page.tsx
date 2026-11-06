import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import {
  Hero,
  Services,
  About,
  Gallery,
  Process,
  ContactForm,
  Testimonials,
} from "@/components/sections";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-brand-surface">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Process />
        <ContactForm />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
