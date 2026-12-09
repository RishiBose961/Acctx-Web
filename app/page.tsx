import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ArchitecturePillars } from "@/components/ArchitecturePillars";
import { VaultEcosystemHub } from "@/components/VaultEcosystemHub";
import { InteractivePreview } from "@/components/InteractivePreview";
import { DesktopGallery } from "@/components/DesktopGallery";
import { Features } from "@/components/Features";
import { SecurityShowcase } from "@/components/SecurityShowcase";
import { Comparison } from "@/components/Comparison";
import { DownloadSection } from "@/components/DownloadSection";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { getGitHubDownloads } from "@/lib/github";

export default async function Home() {
  const downloads = await getGitHubDownloads();

  return (
    <div className="flex min-h-screen flex-col bg-[#0B131E] text-[#F3F0EA] selection:bg-[#C8795A] selection:text-[#0B131E]">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Hub */}
      <main className="flex-1">
        <Hero downloads={downloads} />
        <ArchitecturePillars />
        <RevealOnScroll>
          <VaultEcosystemHub />
        </RevealOnScroll>
        <RevealOnScroll>
          <InteractivePreview />
        </RevealOnScroll>
        <RevealOnScroll>
          <DesktopGallery />
        </RevealOnScroll>
        <RevealOnScroll>
          <Features />
        </RevealOnScroll>
        <RevealOnScroll>
          <SecurityShowcase />
        </RevealOnScroll>
        <RevealOnScroll>
          <Comparison />
        </RevealOnScroll>
        <RevealOnScroll>
          <DownloadSection downloads={downloads} />
        </RevealOnScroll>
        <RevealOnScroll>
          <FAQSection />
        </RevealOnScroll>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
