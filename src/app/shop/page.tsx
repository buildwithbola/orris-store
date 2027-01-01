import React from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Shop: ORRIS",
  description: "Explore all ORRIS fine fragrances, discovery sets, and stoneware home scent objects.",
};

export default function ShopPage() {
  return <ShopClient />;
}
