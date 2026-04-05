import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedLogos from "./components/TrustedLogos";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Tools from "./components/Tools";
import GettingStarted from "./components/GettingStarted";
import WhyChooseUs from "./components/WhyChooseUs";
import ClientReviews from "./components/ClientReviews";
import FAQSection from "./components/FAQSection";
import ContactCTA from "./components/ContactCTA";
import Footer from "./components/Footer";
import Copyright from "./components/Copyright";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero /> 
      <TrustedLogos />
      <Services />
      <Pricing />
      <Tools />
      <GettingStarted />
      <WhyChooseUs />
      <ClientReviews />
      <FAQSection />
      <ContactCTA />
      <Footer />
      <Copyright />
    </main>
  );
}