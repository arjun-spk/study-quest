import type { Metadata } from "next";
import { DestinationGuideView } from "@/components/destinations/DestinationGuideView";
import { DESTINATION_GUIDES } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Study in the United Kingdom",
  description:
    "Study guide, student guidance, and city overview for the United Kingdom (GBP) covering London, Manchester, Birmingham, and Edinburgh.",
};

export default function UnitedKingdomPage() {
  return <DestinationGuideView guide={DESTINATION_GUIDES["united-kingdom"]} />;
}
