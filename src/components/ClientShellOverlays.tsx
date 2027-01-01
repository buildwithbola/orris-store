"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useStore } from "@/context/StoreProvider";

const BagDrawer = dynamic(
  () => import("@/components/BagDrawer").then((mod) => mod.BagDrawer),
  { ssr: false }
);
const SavedDrawer = dynamic(
  () => import("@/components/SavedDrawer").then((mod) => mod.SavedDrawer),
  { ssr: false }
);
const SearchModal = dynamic(
  () => import("@/components/SearchModal").then((mod) => mod.SearchModal),
  { ssr: false }
);

export function ClientShellOverlays() {
  const { bagOpen, savedOpen, searchOpen } = useStore();
  const [everBag, setEverBag] = useState(false);
  const [everSaved, setEverSaved] = useState(false);
  const [everSearch, setEverSearch] = useState(false);

  useEffect(() => {
    if (bagOpen) setEverBag(true);
  }, [bagOpen]);

  useEffect(() => {
    if (savedOpen) setEverSaved(true);
  }, [savedOpen]);

  useEffect(() => {
    if (searchOpen) setEverSearch(true);
  }, [searchOpen]);

  return (
    <>
      {(everBag || bagOpen) && <BagDrawer />}
      {(everSaved || savedOpen) && <SavedDrawer />}
      {(everSearch || searchOpen) && <SearchModal />}
    </>
  );
}
