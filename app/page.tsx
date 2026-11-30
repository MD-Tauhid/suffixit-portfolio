import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/animations/ScrollProgress";
import PageEffects from "@/components/animations/PageEffects";
import JsonLd from "@/components/layout/JsonLd";
import Hero, { VideoHero, SpatialHero, EditorialHero } from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Clients from "@/components/sections/Clients";
import Products from "@/components/sections/Products";
// import Industries from "@/components/sections/Industries";
import IndustriesShowcase from "@/components/sections/IndustriesShowcase";
import Services from "@/components/sections/Services";
import FieldForce from "@/components/sections/FieldForce";
import Process from "@/components/sections/Process";
import Models from "@/components/sections/Models";
// import Why from "@/components/sections/Why";
import Tech from "@/components/sections/Tech";
// import Testimonials3DSection from "@/components/ui/3d-testimonials";
import { StaggerTestimonialsSection } from "@/components/ui/stagger-testimonials";
// import ConnectedStoriesSection from "@/components/sections/ConnectedStories";
// import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollProgress />
      <Header />
      <main id="main">
        
        <SpatialHero />
        {/* <Hero /> */}
        {/* <VideoHero /> */}
        {/* <EditorialHero /> */}
        <Stats />

        {/* 2. Client Logos Section */}
        <Clients />

        {/* 3. Products Section ("Our Products") */}
        <Products />

        {/* Services use the original glass card design. */}
        <Services />

        {/* 5. Field Force Section */}
        <FieldForce />

        {/* The six industries from the website brief - previous expanding cards commented out */}
        {/* <Industries /> */}
        <IndustriesShowcase />

        {/* 6. How We Work Section */}
        <Process />

        {/* 7. Ways to work with us (Four models, one trusted partner) */}
        <Models />

        {/* 9. Technology We Use (Modern Stack Dual Marquee) */}
        <Tech />

        {/* <Why /> - Commented out as requested */}

        {/* Previous 3D Customer Testimonials Section - Commented out as requested */}
        {/* <Testimonials3DSection /> */}

        {/* 10. Stagger Testimonials Interactive Carousel Section */}
        <StaggerTestimonialsSection />

        {/* 11. Contact Section moved to /contact page per meeting notes */}
        {/* <Contact /> */}
      </main>
      <Footer />
      <a className="btn p fab" href="/contact">Book A Demo</a>
      <PageEffects />
      <JsonLd />
    </>
  );
}
