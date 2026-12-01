import Image from "next/image";
import { sponsorLogos } from "@/lib/sponsors";

export default function SponsorsShowcase() {
  return (
    <div className="summit">
      <section id="sponsors" className="sponsor-section section">
        <div className="wrap">
          <div className="section-head"><h2>Past <em>sponsors.</em></h2></div>
          <ul className="logos">
            {sponsorLogos.map(logo => (
              <li key={logo.src}><Image src={logo.src} alt={logo.name} width={145} height={76} sizes="145px" /></li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
