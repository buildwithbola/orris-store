import React from "react";
import type { Metadata } from "next";
import { ScentAtlasClient } from "@/components/ScentAtlasClient";

export const metadata: Metadata = {
  title: "Scent Quiz: ORRIS",
  description:
    "Answer five calm questions about atmosphere, wear time, texture, trail, and room scent to match your ORRIS perfume and 3-vial discovery trio.",
};

export default function AtlasPage() {
  return <ScentAtlasClient />;
}
