import { FAQItem, TestimonialItem } from "@/types";

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Ananya Deshmukh",
    role: "Product Architect",
    city: "Bengaluru",
    serviceBooked: "Intense 2-Bathroom Descaling",
    rating: 5,
    quote:
      "The Dara Nexus crew arrived 5 minutes early in crisp uniforms with sealed equipment. Two years of hard-water limescale on our glass shower partitions vanished in ninety minutes without a drop left on the floor.",
    avatar: "/images/testimonials/customer-1.svg",
    verifiedDate: "Verified Booking • 2 days ago",
  },
  {
    id: "test-2",
    name: "Rohan Malhotra",
    role: "Startup Founder",
    city: "New Delhi",
    serviceBooked: "Foam-Jet Split AC Deep Service",
    rating: 5,
    quote:
      "Transparent pricing before the technician even unpacked. They showed me the pressure gauge readings before and after cleaning, used a waterproof runoff bag, and my AC cooling improved immediately.",
    avatar: "/images/testimonials/customer-2.jpg",
    verifiedDate: "Verified Booking • 5 days ago",
  },
  {
    id: "test-3",
    name: "Meera Nair",
    role: "Interior Stylist",
    city: "Mumbai",
    serviceBooked: "Signature Botanical Glow Facial",
    rating: 5,
    quote:
      "Everything felt like a five-star boutique spa rather than a rushed home visit. Fresh linens, single-use organic ampoules opened in front of me, and zero clean-up afterwards.",
    avatar: "/images/testimonials/customer-3.svg",
    verifiedDate: "Verified Booking • 1 week ago",
  },
  {
    id: "test-4",
    name: "Kabir Sethi",
    role: "Operations Lead",
    city: "Hyderabad",
    serviceBooked: "Smart Switch & Electrical Audit",
    rating: 5,
    quote:
      "Booked at 10 AM and had a licensed electrician at our door in 28 minutes. Fixed three flickering dimmer modules and labelled our entire breaker panel neatly.",
    avatar: "/images/testimonials/customer-2.jpg",
    verifiedDate: "Verified Booking • 2 weeks ago",
  },
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    category: "Trust & Safety",
    question: "How does Dara Nexus verify its service professionals?",
    answer:
      "Every professional on Dara Nexus completes a 4-stage vetting pipeline: government ID and police background verification, live practical skill assessments at our Dara Academy centers, hygiene protocol certification, and ongoing customer rating audits.",
  },
  {
    id: "faq-2",
    category: "Pricing",
    question: "Are the service prices fixed or will there be hidden charges?",
    answer:
      "All standard services carry transparent, upfront fixed pricing shown before you confirm your slot. If a repair job requires additional spare parts, your technician shares an itemized digital rate card inside the app for your approval before starting work.",
  },
  {
    id: "faq-3",
    category: "Warranty",
    question: "What does the Dara Care Service Warranty cover?",
    answer:
      "Repairs and appliance services include up to 90 days of unconditional workmanship warranty, and deep cleaning visits carry a 48-hour spotless re-clean promise. If anything falls short, we dispatch a senior specialist at zero cost.",
  },
  {
    id: "faq-4",
    category: "Scheduling",
    question: "Can I reschedule or cancel a confirmed booking?",
    answer:
      "Yes. You can reschedule to any open time slot or cancel free of charge up to 2 hours before your scheduled arrival window directly from your booking summary.",
  },
  {
    id: "faq-5",
    category: "Supplies",
    question: "Do I need to provide cleaning supplies, tools, or spa kits?",
    answer:
      "No. Dara Nexus specialists arrive fully equipped with commercial-grade tools, eco-certified cleaning solutions, protective floor mats, and single-use sealed beauty kits.",
  },
];
