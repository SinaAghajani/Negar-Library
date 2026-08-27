import AboutNegaar from "@/components/home/AboutNegaar";
import Categories from "@/components/home/Categories";
import FeaturedBooks from "@/components/home/FeaturedBooks";
import Hero from "@/components/home/Hero";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturedBooks />
      <Categories />
      <AboutNegaar />
      <Footer />
    </main>
  );
}
