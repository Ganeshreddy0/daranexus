export interface ServiceCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  serviceCount: number;
  etaBadge?: string;
  tag?: string;
  iconName:
    | "sparkles"
    | "scissors"
    | "userCheck"
    | "wind"
    | "wrench"
    | "paintbrush"
    | "shieldCheck"
    | "home";
  accentColor: string;
  image: string;
  pillar: "all" | "home-care" | "beauty" | "repairs" | "smart-home";
}

export interface ServiceItem {
  id: string;
  title: string;
  categoryId: string;
  categoryName: string;
  pillar: "home-care" | "beauty" | "repairs" | "smart-home";
  description: string;
  highlights: string[];
  rating: number;
  reviewCount: string;
  duration: string;
  price: number;
  originalPrice?: number;
  badge?: "Popular" | "Value Pack" | "Top Rated" | "New" | "Express 30m";
  optionsCount?: number;
  image: string;
  warranty: string;
  popular?: boolean;
  featured?: boolean;
}

export interface FeaturedSpotlight {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  categoryId: string;
  serviceId: string;
  image: string;
  theme: "emerald" | "indigo" | "amber";
}

export interface ServiceLocation {
  id: string;
  city: string;
  area: string;
  fullAddress: string;
  etaMinutes: number;
  isPopular?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  city: string;
  serviceBooked: string;
  rating: number;
  quote: string;
  avatar: string;
  verifiedDate: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface BookingCartItem {
  service: ServiceItem;
  quantity: number;
}
