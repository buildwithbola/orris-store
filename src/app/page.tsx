import React from "react";
import { MistCinemaHero } from "@/components/home/MistCinemaHero";
import { BestsellersPerfumeShop } from "@/components/home/BestsellersPerfumeShop";
import { QuickScentMatcher } from "@/components/home/QuickScentMatcher";
import { LinenDiscoveryUnboxer } from "@/components/home/LinenDiscoveryUnboxer";
import { DtcHomeAndProof, GrasseGuidesStrip } from "@/components/home/DtcHomeAndProof";
import { PerfumersOrganSection } from "@/components/home/PerfumersOrganSection";

export default function HomePage() {
  return (
    <>
      <MistCinemaHero />
      <BestsellersPerfumeShop />
      <QuickScentMatcher />
      <LinenDiscoveryUnboxer />
      <DtcHomeAndProof />
      <PerfumersOrganSection />
      <GrasseGuidesStrip />
    </>
  );
}
