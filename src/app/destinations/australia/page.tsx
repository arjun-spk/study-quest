import type { Metadata } from "next";
import { DestinationGuideView } from "@/components/destinations/DestinationGuideView";
import { DESTINATION_GUIDES } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Study in Australia",
  description:
    "Study guide, student guidance, and city overview for Australia (AUD) covering Sydney, Melbourne, Brisbane, and Perth.",
};

export default function AustraliaPage() {
  return <DestinationGuideView guide={DESTINATION_GUIDES.australia} />;
}
