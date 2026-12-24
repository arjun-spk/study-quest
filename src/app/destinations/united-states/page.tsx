import type { Metadata } from "next";
import { DestinationGuideView } from "@/components/destinations/DestinationGuideView";
import { DESTINATION_GUIDES } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Study in the United States",
  description:
    "Study guide, student guidance, and city overview for the United States (USD) covering New York, Boston, Chicago, and Austin.",
};

export default function UnitedStatesPage() {
  return <DestinationGuideView guide={DESTINATION_GUIDES["united-states"]} />;
}
