import React from "react";
import type { Metadata } from "next";
import { DiscoveryBuilderClient } from "@/components/DiscoveryBuilderClient";

export const metadata: Metadata = {
  title: "Discovery Set: ORRIS",
  description: "Choose any three 2 ml sample sprays in a linen tray with $38 credit toward your next 50 ml bottle.",
};

export default function DiscoveryPage() {
  return <DiscoveryBuilderClient />;
}
