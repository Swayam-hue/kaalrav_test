import { HoverEffect } from "./card-hover-effect";
import aurshImage from "../../assets/aursh.jpeg";

export function CardHoverEffectDemo() {
  return (
    <div className="max-w-5xl mx-auto px-8">
      <HoverEffect items={projects} />
    </div>
  );
}

interface Project {
  title: string;
  description: string;
  image: string;
}

export const projects: Project[] = [
  {
    title: "Aursh",
    description:
      "Very good man",
    image: aurshImage,
  },
  {
    title: "Sristy",
    description:
      "Good woman",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    title: "Anmol",
    description:
      "Bsc wala good boy",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  }
];
