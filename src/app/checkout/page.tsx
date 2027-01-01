import React from "react";
import type { Metadata } from "next";
import { CheckoutClient } from "@/components/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout: ORRIS",
  description: "Complete your ORRIS fragrance order with free 2 ml try-first vials and complimentary linen gift wrap.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
