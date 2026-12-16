import Providers from "@/components/Providers";
import Background from "@/components/Background";
import GsapSetup from "@/components/GsapSetup";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScrollBand from "@/components/ScrollBand";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Integrations from "@/components/Integrations";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import { getUser } from "@/lib/github";
import { jsonLd } from "@/lib/seo";

export const revalidate = 3600;

export default async function Home() {
  const user = await getUser();

  return (
    <Providers>
      {/* Structured data (Person, WebSite, ProfilePage). "<" is escaped so the JSON can't break out of the script tag. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, "\\u003c") }}
      />
      <GsapSetup />
      <Loader />
      <Cursor />
      <Background />
      <ScrollProgress />
      <Navbar />
      <main className="relative overflow-x-clip">
        <Hero user={user} />
        <ScrollBand />
        <About />
        <Experience />
        <Skills />
        <Integrations />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
    </Providers>
  );
}
