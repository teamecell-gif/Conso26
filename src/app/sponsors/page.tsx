import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SponsorsShowcase from "@/components/explore/SponsorsShowcase";

export default function SponsorsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="pt-20">
        <SponsorsShowcase />
      </div>
      <Footer />
    </main>
  );
}
