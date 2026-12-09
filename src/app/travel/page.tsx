import type { Metadata } from "next";
import { TravelCard } from "@/components/ContentCards";
import PageHeader from "@/components/PageHeader";
import { getAllTravelStories } from "@/lib/travel";

export const metadata: Metadata = {
  title: "Travel",
  description: "Travel stories, small discoveries, and time away from the keyboard.",
};

export default function TravelPage() {
  const stories = getAllTravelStories();

  return (
    <div className="site-shell pb-20">
      <PageHeader
        eyebrow="Away from the keyboard"
        title="A change of scenery."
        description="Places I've been, things I've noticed, and stories worth bringing home. A little less itinerary, a little more curiosity."
      />
      <div className="grid gap-6">
        {stories.map((story) => <TravelCard key={story.slug} story={story} />)}
      </div>
      {stories.length === 0 && <p className="py-12 text-muted">No travel stories published here yet.</p>}
    </div>
  );
}
