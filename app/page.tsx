import Hero from "@/components/sections/Hero";
import RepairSearchForm from "@/components/sections/RepairSearchForm";
import Products from "@/components/sections/Products";
import HomeSections from "@/components/sections/OtherSections";
import Contact from "@/components/sections/Contact";
import Reviews from "@/components/sections/Reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <RepairSearchForm />
      <Reviews />
      <Products />
      <HomeSections />
      <Contact />
    </>
  );
}
