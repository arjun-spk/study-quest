import type { Metadata } from "next";
import { DestinationGuideView } from "@/components/destinations/DestinationGuideView";
import { DESTINATION_GUIDES } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Study in Europe",
  description:
    "Regional European study guide covering Germany, France, Finland, and Ireland (EUR) with country-by-country city planning.",
};

export default function EuropePage() {
  return <DestinationGuideView guide={DESTINATION_GUIDES.europe} />;
}
