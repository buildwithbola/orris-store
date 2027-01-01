import React from "react";
import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact: ORRIS",
  description: "Write to the ORRIS Paris salon and Grasse studio for scent advice, allergen help, or order support.",
};

export default function ContactPage() {
  return <ContactClient />;
}
