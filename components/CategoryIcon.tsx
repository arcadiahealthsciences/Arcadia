import {
  Apple,
  BookOpen,
  Brain,
  Bus,
  Compass,
  Droplets,
  Fish,
  Flower2,
  GraduationCap,
  HeartPulse,
  Leaf,
  MapPin,
  Palette,
  Smile,
  Sprout,
  Sun,
  Trees,
  Waves,
} from "lucide-react";
import type { CategoryIconKey } from "@/data/siteData";

export default function CategoryIcon({
  name,
  className = "h-6 w-6",
}: {
  name: CategoryIconKey;
  className?: string;
}) {
  const props = { className, strokeWidth: 2 };

  switch (name) {
    case "heart-pulse":
      return <HeartPulse {...props} />;
    case "droplets":
      return <Droplets {...props} />;
    case "smile":
      return <Smile {...props} />;
    case "leaf":
      return <Leaf {...props} />;
    case "brain":
      return <Brain {...props} />;
    case "graduation-cap":
      return <GraduationCap {...props} />;
    case "book-open":
      return <BookOpen {...props} />;
    case "waves":
      return <Waves {...props} />;
    case "palette":
      return <Palette {...props} />;
    case "trees":
      return <Trees {...props} />;
    case "sprout":
      return <Sprout {...props} />;
    case "fish":
      return <Fish {...props} />;
    case "apple":
      return <Apple {...props} />;
    case "flower-2":
      return <Flower2 {...props} />;
    case "sun":
      return <Sun {...props} />;
    case "compass":
      return <Compass {...props} />;
    case "bus":
      return <Bus {...props} />;
    case "map-pin":
      return <MapPin {...props} />;
  }
}
