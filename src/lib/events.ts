import { eventBrands } from "./ecell.ts";

export interface EventItem {
  title: string;
  category: "Pitch" | "Finance" | "Strategy" | "Leadership" | "Innovation" | "Experience" | "Talks" | string;
  categoryGroup?: "All" | "Pitching" | "Finance" | "Leadership" | "Experience" | string;
  description: string;
  tagline?: string;
  logo?: string;
  image?: string;
  date?: string;
  location?: string;
  link?: string;
}

export const events: EventItem[] = [
  {
    title: "Startup Conclave",
    category: "Pitch",
    categoryGroup: "Pitching",
    tagline: "National Business Plan Competition",
    description: "Our flagship B-plan challenge turning disruptive ideas into market-tested ventures with angel syndicate backing.",
    logo: eventBrands["startup-conclave"]?.logo,
    link: eventBrands["startup-conclave"]?.href,
    date: "05 Feb 2027",
    location: "Auditorium, VNIT",
  },
  {
    title: "Shark Tank Conso",
    category: "Pitch",
    categoryGroup: "Pitching",
    tagline: "Where Ideas Meet Opportunity",
    description: "Startup founders pitch their business models live before top-tier angel syndicates and venture capitalists.",
    date: "06 Feb 2027",
    location: "Senate Hall, VNIT",
  },
  {
    title: "Startup Expo",
    category: "Pitch",
    categoryGroup: "Pitching",
    tagline: "National Innovation Exhibition",
    description: "Exhibition stalls, prototype launches, and investor interaction for 100+ high-potential startups.",
    logo: eventBrands["startup-expo"]?.logo,
    link: eventBrands["startup-expo"]?.href,
    date: "05 - 07 Feb 2027",
    location: "Exhibition Ground, VNIT",
  },
  {
    title: "Wallstreet",
    category: "Finance",
    categoryGroup: "Finance",
    tagline: "Trade Smart. Build Wealth.",
    description: "High-speed simulated trading competition testing portfolio management, risk hedging, and financial intuition.",
    logo: eventBrands["wallstreet"]?.logo,
    link: eventBrands["wallstreet"]?.href,
    date: "06 Feb 2027",
    location: "Virtual Floor & CRC",
  },
  {
    title: "IPL Auction",
    category: "Strategy",
    categoryGroup: "Finance",
    tagline: "Bid Smart. Build Your Dream Team.",
    description: "Cricket analytics meets corporate bidding strategy. Manage a ₹2.0 Cr virtual budget to build the champion franchise.",
    logo: eventBrands["ipl-auction"]?.logo,
    link: eventBrands["ipl-auction"]?.href,
    date: "07 Feb 2027",
    location: "CRC Hall, VNIT",
  },
  {
    title: "FIFA Auction",
    category: "Strategy",
    categoryGroup: "Finance",
    tagline: "Build Your Winning XI",
    description: "Sports bidding simulation combining football management, scouting analytics, and purse allocation.",
    date: "07 Feb 2027",
    location: "CRC Hall, VNIT",
  },
  {
    title: "CEO",
    category: "Leadership",
    categoryGroup: "Leadership",
    tagline: "Think Like A Leader. Act Like A CEO.",
    description: "Real-world corporate crisis turnaround, group discussion, case study defense, and boardroom simulation.",
    logo: eventBrands["ceo"]?.logo,
    link: eventBrands["ceo"]?.href,
    date: "06 Feb 2027",
    location: "Management Dept, VNIT",
  },
  {
    title: "Jugaad",
    category: "Innovation",
    categoryGroup: "Leadership",
    tagline: "Think Creative. Start Small. Earn Big.",
    description: "Teams receive ₹100 seed capital to innovate, trade, negotiate, and maximize real profits within a strict deadline.",
    logo: eventBrands["jugaad"]?.logo,
    link: eventBrands["jugaad"]?.href,
    date: "06 Feb 2027",
    location: "Campus Wide, VNIT",
  },
  {
    title: "Networking Arena",
    category: "Talks",
    categoryGroup: "Leadership",
    tagline: "Connect. Collaborate. Grow.",
    description: "Engage directly with CXOs, tech partners, and McKinsey directors for career roadmap and mentorship sessions.",
    logo: "/networkingarena-D40gd633.webp",
    date: "05 Feb 2027",
    location: "Conference Hall, VNIT",
  },
  {
    title: "TEDx VNIT",
    category: "Talks",
    categoryGroup: "Experience",
    tagline: "Ideas Worth Spreading",
    description: "A premier stage bringing visionary speakers, defense scientists, and thought leaders to spark personal growth.",
    link: "https://www.tedxvnit.com/",
    date: "05 Feb 2027",
    location: "Auditorium, VNIT",
  },
  {
    title: "Hult Prize",
    category: "Pitch",
    categoryGroup: "Pitching",
    tagline: "Ventures That Impact",
    description: "The world's largest student competition focused on scalable business solutions tackling UN Sustainable Development Goals.",
    logo: "/hultprize-CoQqOHCs.webp",
    link: "https://www.instagram.com/hultprize_vnit/",
    date: "07 Feb 2027",
    location: "Senate Hall, VNIT",
  },
  {
    title: "ConsoNite",
    category: "Experience",
    categoryGroup: "Experience",
    tagline: "One Stage. Endless Energy.",
    description: "The grand musical concert of Consortium, featuring Bollywood sensation Asees Kaur in an unforgettable open-air night.",
    date: "07 Feb 2027",
    location: "Main Ground, VNIT",
  },
  {
    title: "Auto Expo",
    category: "Experience",
    categoryGroup: "Experience",
    tagline: "Fuel the Thrill",
    description: "An extraordinary high-energy automotive showcase featuring exotic supercars, superbikes, and motorsport culture.",
    date: "06 Feb 2027",
    location: "SAC Ground, VNIT",
  },
  {
    title: "Food Fest",
    category: "Experience",
    categoryGroup: "Experience",
    tagline: "A Feast of Flavours",
    description: "30+ culinary food stalls, live acoustic performances, and social hangout zones across all 3 days.",
    date: "05 - 07 Feb 2027",
    location: "Cafeteria Grounds, VNIT",
  },
];

export const allEvents: EventItem[] = events;
