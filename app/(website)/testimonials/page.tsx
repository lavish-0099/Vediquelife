import type { Metadata } from "next";
import TestimonialsView from "@/components/testimonials/testimonials-view";

export const metadata: Metadata = {
  title: "Testimonials | Vedique Ayurveda",
  description:
    "Explore real stories and health journeys from Vedique members across Weight Management, Lifestyle Disease Management, and Family Nutrition.",
};

export default function TestimonialsPage() {
  return <TestimonialsView />;
}
