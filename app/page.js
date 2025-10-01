import Banner from "@/components/Banner";
import FeaturedSection from "@/components/FeaturedSection/FeaturedSection";
import Footer from "@/components/Footer/Footer";
import Projects from "@/components/Projects/Projects";
import { cn } from "@/lib/utils";
export default function Home() {
  return (
    <>
      <div>
        <Banner />
        <div className="w-[83%] mx-auto">
          <FeaturedSection />
          <Projects />
          <Footer />
        </div>
      </div>
    </>
  );
}
