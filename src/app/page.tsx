"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { events, speakers } from "@/lib/summit-programme";
import ScheduleSection from "@/components/explore/ScheduleSection";
import SponsorsShowcase from "@/components/explore/SponsorsShowcase";
import { eventBrands, publicRelationsEmail } from "@/lib/ecell";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CampusJournal from "@/components/CampusJournal";
import EditionTimeline from "@/components/EditionTimeline";

const archive = "/extracted_photos/";
const heroPhotos = [
  { image: "expo-avenue", caption: "The walk to Startup Expo", alt: "Students walking between outdoor expo stalls under campus trees" },
  { image: "auto-expo", caption: "Lined up for Auto Expo", alt: "A row of motorcycles outside a campus building" },
  { image: "guest-at-lectern", caption: "Taking the microphone", alt: "A guest speaking beside the lectern" },
  { image: "hult-prize-panel", caption: "The Hult Prize panel, ’26", alt: "Panellists seated together on the Hult Prize stage" },
  { image: "audience", caption: "A question from the floor", alt: "An audience member with a microphone at a summit session" }
];

const eventPhotographs: Record<string, { image: string; caption: string }> = {
  "shark-tank": { image: "shark-tank-presentation", caption: "Two presenters take the floor at the investors’ session, Consortium ’26." },
  "ipl-auction": { image: "auction-team-notes", caption: "A franchise team at its table, IPL Auction ’24." },
  "render-io": { image: "render-emblem", caption: "A designer explains an emblem at Render.ico, Consortium ’24." }
};

function photoSources(name: string, widths: number[]) {
  return widths.map(width => `/home-photos/${name}-${width}.avif ${width}w`).join(", ");
}

function ArchivePrint() {
  const [index, setIndex] = useState(0);
  const photo = heroPhotos[index];
  return (
    <figure className="archive-print">
      <div className="print-image" key={photo.image}>
        <picture>
          <source type="image/avif" srcSet={photoSources(photo.image, [384, 640])} sizes="(max-width: 720px) 45vw, 310px" />
          <Image src={"/summit-archive/" + photo.image + ".webp"} alt={photo.alt} fill loading="eager" sizes="(max-width: 720px) 45vw, 310px" />
        </picture>
      </div>
      <figcaption>
        <span aria-live="polite">
          <small>From the archive · {index + 1}/{heroPhotos.length}</small>
          {photo.caption}
        </span>
        <button type="button" aria-label="Next archive photograph"
          onClick={() => setIndex(current => (current + 1) % heroPhotos.length)}>
          <ArrowRight size={17} aria-hidden="true"/>
        </button>
      </figcaption>
    </figure>
  );
}

const institutions = [
  { name: "E-Cell VNIT", text: "Founded in 2003, VNIT Nagpur’s Entrepreneurship Cell runs workshops, founder talks and student competitions throughout the year. At Consortium, that work spills out of classrooms and onto the expo lawns.", link: "https://www.ecellvnit.org/", label: "Meet E-Cell" },
  { name: "V3F VNIT Nagpur", text: "VNIT’s startup incubation foundation helps student teams and researchers take an early prototype further through pre-incubation, mentoring and access to the institute’s startup community.", link: "https://v3foundation.in/", label: "Visit V3F" },
  { name: "Consortium", text: "For three days, the student summit brings founders, speakers and college teams to Nagpur for pitch finals, workshops, trading simulations and live music.", link: "#events", label: "Browse the events" }
];
export default function Home() {
  const [institution, setInstitution] = useState(0);
  const [event, setEvent] = useState<typeof events[number] | null>(null);
  const eventDialog = useRef<HTMLDialogElement>(null);
  const eventPhoto = event ? eventPhotographs[event.id] : undefined;
  const selectedBrand = event ? eventBrands[event.id] : undefined;

  return <div className="summit" id="top">
    <a className="skip" href="#about">Skip to summit information</a>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "Event", name: "Consortium ’27",
      startDate: "2027-02-05T09:30:00+05:30", endDate: "2027-02-07T22:30:00+05:30",
      location: { "@type": "Place", name: "VNIT Nagpur", address: "South Ambazari Road, Nagpur, Maharashtra, India" },
      organizer: { "@type": "Organization", name: "E-Cell VNIT", url: "https://www.ecellvnit.org/" }
    }) }} />
    <Navbar />
    <main>
      <div className="summit-opening">
        <section id="hero" className="stage">
          <picture style={{display: "contents"}}>
            <source media="(max-width: 600px) and (orientation: portrait)" type="image/avif" srcSet={photoSources("stage-mobile", [480, 800])} sizes="100vw" />
            <source type="image/avif" srcSet={photoSources("stage", [768, 1440, 1920])} sizes="100vw" />
            <Image src="/bg_1.jpg" alt="" fill loading="eager" fetchPriority="high" sizes="100vw" className="stage-photo"/>
          </picture>
          <div className="wrap stage-content">
            <div className="stage-meta"><span>VNIT Nagpur</span><span>19th edition</span></div>
            <ArchivePrint />
            <div className="stage-title">
              <p>The Entrepreneurship Summit</p>
              <h1><Image src="/consortium-27-wordmark.webp" alt="Consortium ’27" width={1500} height={258} unoptimized loading="eager" className="summit-wordmark" /></h1>
              <div className="hero-actions"><a className="action" href="#thematic-tracks">See the summit in photos <ArrowDown size={16}/></a>
                <a className="journal-link" href="#schedule">Explore the programme <ArrowRight size={16}/></a></div>
            </div>
          </div>
        </section>
        <div className="dateline"><div className="wrap date-inner"><span>05 — 07 February 2027</span><span>Visvesvaraya National Institute of Technology, Nagpur</span></div></div>
      </div>

      <section id="about" className="paper section"><div className="wrap about-grid">
        <div><p className="label">About the summit</p><h2>Built at<br/><em>VNIT Nagpur.</em></h2>
          <p className="intro">For three days, student teams take over the lecture halls, the expo lawns and the stage.</p></div>
        <figure className="about-photograph"><picture>
          <source type="image/avif" srcSet={photoSources("expo-visitors", [480, 800, 1440])} sizes="(max-width: 720px) 90vw, 47vw" />
          <Image src="/summit-archive/expo-visitors.webp" alt="Students walking between red exhibition tents on the tree-lined campus" width={1660} height={1107} sizes="(max-width: 720px) 90vw, 47vw"/></picture>
          <figcaption>Between the stalls at Startup Expo, VNIT Nagpur.</figcaption></figure>
        <div className="institutions">{institutions.map((org, i) => <div className="institution" key={org.name}>
          <h3><button aria-expanded={institution === i} aria-controls={"institution-" + i} onClick={() => setInstitution(institution === i ? -1 : i)}>{org.name}<Plus className={institution === i ? "turned" : ""}/></button></h3>
          <div id={"institution-" + i} hidden={institution !== i}>
            {org.name === "V3F VNIT Nagpur" && <Image src="/vnit-v3f.webp" alt="VNIT Nagpur and V3F" width={591} height={325} sizes="155px" className="v3f-logo" />}
            <p>{org.text}</p><a className="inline-link" href={org.link}>{org.label} <ArrowUpRight size={15}/></a></div>
        </div>)}</div>
      </div></section>

      <CampusJournal />

      <ScheduleSection />

      <section id="events" className="paper section event-section"><div className="wrap"><div className="section-head"><h2>Events</h2><span className="small">{events.length} competitions</span></div>
        <div className="event-list">
          {events.map(item => {
            return <button key={item.id} onClick={() => {
              setEvent(item);
              eventDialog.current?.showModal();
            }}>
              <span className="event-name">
                {item.title}
              </span>
              <small>{item.category}</small><ArrowUpRight size={19}/>
            </button>;
          })}
        </div>
      </div></section>

      <EditionTimeline />

      <section id="speakers" className="dark section"><div className="wrap"><p className="label">From the E-Cell archive</p><h2>Speakers <em>&amp; guests.</em></h2>
        <div className="portrait-grid">{speakers.map(person => <figure key={person.image}><div className="portrait"><Image src={person.image} alt={person.name} fill sizes="(max-width: 600px) 44vw, (max-width: 900px) 30vw, 23vw" /></div>
          <figcaption><h3>{person.name}</h3><p>{person.role}{person.organization && " · " + person.organization}</p></figcaption></figure>)}</div>
      </div></section>

      <section id="csr" className="paper section"><div className="wrap impact-grid"><div className="impact-photo"><Image src={archive + "page_04_img_01_xref531_upscaled_1680x1838.jpg"} alt="School groups, students and mentors during outreach visits" width={1680} height={1838} sizes="(max-width: 720px) 92vw, 50vw"/></div>
        <div><p className="label">School outreach</p><h2>Beyond <em>campus.</em></h2><p className="intro">Project Jyoti brings financial literacy into school classrooms. The National Entrepreneurship Olympiad introduces students in classes 6–12 to business ideas, value propositions and finance.</p><a className="inline-link" href={eventBrands.neo?.href}>Explore NEO <ArrowUpRight size={16}/></a>
          <dl className="impact-stats">{[["600+","Olympiad participants in 2025"],["6–12","Eligible school grades"]].map(([value,label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
      </div></section>

      <SponsorsShowcase />
    </main>

    <Footer />

    <dialog ref={eventDialog} className="summit-dialog" aria-labelledby="event-title" onClick={e => {if (e.target === e.currentTarget) eventDialog.current?.close();}}>
      {event && <div className="dialog-content"><button className="dialog-close" aria-label="Close event" onClick={() => eventDialog.current?.close()}><X/></button>
        <p className="label">{event.category}</p><h2 id="event-title">{event.title}</h2><p>{event.description}</p><p>{event.teamSize} team members · {event.venue}</p>
        {eventPhoto && <figure className="event-photo">
          <Image src={"/summit-archive/" + eventPhoto.image + ".webp"} width={720} height={460} sizes="(max-width: 620px) 85vw, 540px" alt={eventPhoto.caption}/>
          <figcaption>{eventPhoto.caption}</figcaption>
        </figure>}
        <h3>Eligibility and rules</h3><p>{event.eligibility}</p><ul>{event.rules.map(rule => <li key={rule}>{rule}</li>)}</ul><h3>Rounds</h3><ul>{event.rounds.map(round => <li key={round.name}><strong>{round.date} · {round.name}</strong><br/>{round.desc}</li>)}</ul>
        <p>Prize pool · {event.prizePool}</p>
        <a className="inline-link" href={"mailto:" + publicRelationsEmail}>Contact E-Cell VNIT <ArrowUpRight size={16}/></a><br/>
        {selectedBrand?.href && <a className="action" href={selectedBrand.href} target="_blank" rel="noreferrer">Visit event website <ArrowUpRight size={16}/></a>}
      </div>}
    </dialog>

  </div>;
}
