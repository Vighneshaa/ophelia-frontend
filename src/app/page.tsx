import Header from "../components/Header";
import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";
import Categories from "../components/Categories";
import About from "../components/About";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-stone-50 to-white">
      <Header />
      <Hero />
      <FeaturedProducts />
      <Categories />
      <About />
      <Footer />
    </main>
  );
}
