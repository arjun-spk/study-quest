import type { Metadata } from "next";
import { DestinationGuideView } from "@/components/destinations/DestinationGuideView";
import { DESTINATION_GUIDES } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Study in New Zealand",
  description:
    "Study guide, student guidance, and city overview for New Zealand (NZD) covering Auckland, Wellington, Christchurch, and Dunedin.",
};

export default function NewZealandPage() {
  return <DestinationGuideView guide={DESTINATION_GUIDES["new-zealand"]} />;
}
