import { CheckCircle, Clock, Hammer, MapPin, Shield, Star, Truck } from "lucide-react";

export const NAV_LINKS = [
  { name: "Process", href: "#process" },
  { name: "Services", href: "#services" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#reviews" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

export const SERVICES = [
  {
    title: "Driveways",
    description: "Engineered for heavy loads and curb appeal. We use 60mm or 80mm pavers with proper edge restraints.",
    timeline: "2-4 Days",
    price: "From $12/sq ft",
    icon: Truck,
  },
  {
    title: "Patios",
    description: "Expand your outdoor living space. Custom patterns and integrated drainage solutions.",
    timeline: "2-3 Days",
    price: "From $14/sq ft",
    icon:  Hammer, // Using Hammer as a generic construction icon placeholder
  },
  {
    title: "Pool Decks",
    description: "Slip-resistant, cool-touch pavers designed for wet environments. Remodel or new construction.",
    timeline: "3-5 Days",
    price: "From $15/sq ft",
    icon: Star, // Placeholder
  },
  {
    title: "Walkways",
    description: "Connect your spaces with elegant, durable paths. Proper compaction prevents settling.",
    timeline: "1-2 Days",
    price: "From $12/sq ft",
    icon: MapPin, // Placeholder
  },
  {
    title: "Repairs & Sealing",
    description: "Restore sunken pavers, fix root damage, and seal for color enhancement and protection.",
    timeline: "1-2 Days",
    price: "Custom Quote",
    icon: Shield,
  },
  {
    title: "Landscape Features",
    description: "Retaining walls, fire pits, and sitting walls to complement your hardscape.",
    timeline: "Varies",
    price: "Custom Quote",
    icon: CheckCircle, // Placeholder
  },
];

export const PROCESS_STEPS = [
  {
    title: "Measure & Design",
    description: "On-site consultation to verify slopes, drainage needs, and material selection.",
    icon: MapPin,
  },
  {
    title: "Base & Drainage",
    description: "Excavation and installation of engineered crushed concrete base for stability.",
    icon: Hammer,
  },
  {
    title: "Precise Installation",
    description: "Professional laying with tight joints, edge restraints, and plate compaction.",
    icon:  CheckCircle,
  },
  {
    title: "Inspection & Warranty",
    description: "Final walkthrough, joint sand application, and activation of your 2-year warranty.",
    icon: Shield,
  },
];

export const FAQS = [
  {
    question: "Do you offer a warranty?",
    answer: "Yes, we provide a 2-year workmanship warranty on all new installations, covering settling and edge restraint failure.",
  },
  {
    question: "Do I need a permit?",
    answer: "Most driveway and structural projects require a permit. We handle the permitting process with your local municipality.",
  },
  {
    question: "How long does installation take?",
    answer: "Typical driveways take 2-4 days. Patios often take 2-3 days. We provide a specific timeline with your estimate.",
  },
  {
    question: "What maintenance is required?",
    answer: "We recommend cleaning and resealing every 2-3 years to protect the color and prevent weed growth in joints.",
  },
];

export const REVIEWS = [
  {
    name: "Sarah M.",
    location: "Winter Garden",
    text: "Top 1 Pavers transformed our driveway. The crew was professional, on time, and the drainage issue we had is completely fixed.",
    rating: 5,
  },
  {
    name: "James R.",
    location: "Orlando",
    text: "Honest pricing and great communication. They explained the base prep process clearly, which no other contractor did.",
    rating: 5,
  },
  {
    name: "Elena G.",
    location: "Windermere",
    text: "Love our new pool deck! They finished ahead of schedule and left the site spotless. Highly recommend.",
    rating: 5,
  },
];
