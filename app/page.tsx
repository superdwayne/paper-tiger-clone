import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ClientMarquee from "@/components/ClientMarquee";
import ScrollZoomSection from "@/components/ScrollZoomSection";
import WorkShowcase from "@/components/WorkShowcase";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ClientMarquee />
        <ScrollZoomSection />
        <WorkShowcase />
      </main>
      <Footer />
    </>
  );
}
