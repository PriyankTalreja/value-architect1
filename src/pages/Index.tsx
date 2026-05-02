import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { NorthStarStory } from "@/components/sections/NorthStarStory";
import { Problem } from "@/components/sections/Problem";
import { PricingModels } from "@/components/sections/PricingModels";
import { MarginDefense } from "@/components/sections/MarginDefense";
import { NewFunction } from "@/components/sections/NewFunction";
import { Projections } from "@/components/sections/Projections";
import { LivePilot } from "@/components/sections/LivePilot";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <NorthStarStory />
        <Problem />
        <PricingModels />
        <MarginDefense />
        <NewFunction />
        <Projections />
        <LivePilot />
      </main>
      <SiteFooter />
    </div>
  );
};

export default Index;
