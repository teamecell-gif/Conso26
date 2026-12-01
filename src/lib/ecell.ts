// Event identities and destinations from E-Cell VNIT's footer and public assets.
interface EventBrand {
  label: string;
  logo: string;
  href?: string;
}

export const eventBrands: Record<string, EventBrand | undefined> = {
  "startup-conclave": { label: "Startup Conclave", logo: "/event-marks/suc.webp", href: "https://startupconclave.ecellvnit.org/" },
  "startup-expo": { label: "Startup Expo", logo: "/expo-BuSr9Ws3.webp", href: "https://expo.ecellvnit.org/" },
  neo: { label: "NEO", logo: "/event-marks/NEO.webp", href: "https://neo.ecellvnit.org/" },
  launchpad: { label: "Launchpad", logo: "/event-marks/LP.webp", href: "https://www.ecellvnit.org/launchpad" },
  "ipl-auction": { label: "IPL Auction", logo: "/event-marks/ipl.webp", href: "https://ipl.ecellvnit.org/" },
  jugaad: { label: "Jugaad", logo: "/event-marks/jugaad.webp", href: "https://jugaad.ecellvnit.org/" },
  ceo: { label: "CEO", logo: "/event-marks/ceo.webp", href: "https://ceo.ecellvnit.org/" },
  wallstreet: { label: "Wallstreet", logo: "/event-marks/wallstreet.webp", href: "https://wallstreet.ecellvnit.org/" },
  "render-io": { label: "Render.ico", logo: "/event-marks/render.webp", href: "https://www.ecellvnit.org/render" },
  swadeshi: { label: "Swades", logo: "/event-marks/swades.webp" }
};

export const corporateEmail = "corporateaffairs@ecellvnit.co.in";
export const publicRelationsEmail = "pr@ecellvnit.co.in";

export const socials = [
  ["Instagram", "https://www.instagram.com/ecellvnit/"],
  ["LinkedIn", "https://www.linkedin.com/company/theentrepreneurshipcellvnit/mycompany/"],
  ["Facebook", "https://m.facebook.com/vnitecell/"],
  ["YouTube", "https://www.youtube.com/channel/UC0KNOmODhqLcEpcfN9qEsIQ"],
  ["X", "https://x.com/ecell_vnit"]
];
