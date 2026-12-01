"use client";

import Image from "next/image";
import { useState } from "react";

type TimelineMoment = {
  date: string;
  iso: string;
  title: string;
  image: string;
  position?: string;
  alt: string;
  text: string;
};

const editions: { year: number; moments: TimelineMoment[] }[] = [
  {
    year: 2024,
    moments: [
      { date: "9 February", iso: "2024-02-09", title: "Opening night", image: "opening-night-2024", position: "50% 22%", alt: "A flautist and singer performing side by side under the stage lights", text: "A singer and a flautist shared the stage on the first evening of Consortium ’24." },
      { date: "10 February", iso: "2024-02-10", title: "IPL Auction", image: "auction-floor-2024", alt: "Three students at an IPL Auction table, one holding a bidding paddle", text: "On day two, teams took their places at the auction tables to build their cricket squads." },
      { date: "11 February", iso: "2024-02-11", title: "Render.ico", image: "render-presentation", alt: "Two participants presenting an illustrated design on a classroom screen", text: "On the final afternoon, designers brought their work to the front of the classroom." }
    ]
  },
  {
    year: 2025,
    moments: [
      { date: "15 January – 2 February", iso: "2025-01-15", title: "National Entrepreneurship Olympiad", image: "olympiad-group", alt: "School students gathered for a group photograph outdoors at VNIT", text: "More than 600 school students participated. The Olympiad ran from a first-round questionnaire to individual interviews." },
      { date: "7 February", iso: "2025-02-07", title: "Waves of Wisdom", image: "tedx-onstage", alt: "A guest receiving a memento on the TEDx VNIT stage", text: "More than 900 people took part in TEDx VNIT’s evening of talks." },
      { date: "8–9 February", iso: "2025-02-08", title: "Ideation Bootcamp", image: "bootcamp-group", alt: "Bootcamp participants and mentors gathered at the front of a lecture hall", text: "Over two days, more than 100 participants worked on problems, developed prototypes and pitched their ideas to a jury." }
    ]
  },
  {
    year: 2026,
    moments: [
      { date: "14 February · Afternoon", iso: "2026-02-14", title: "CEO", image: "ceo-2026", alt: "A team presenting beside the classroom screen during CEO", text: "Teams had the floor for their presentations at the CEO competition." },
      { date: "15 February · Morning", iso: "2026-02-15", title: "Shark Tank Conso", image: "investor-summit", alt: "A participant facing the Investors Summit stage and seated panel", text: "A participant faced the investors’ panel during the morning pitch session." },
      { date: "15 February · Evening", iso: "2026-02-15", title: "ConsoNite", image: "consonite-spotlight", position: "50% 35%", alt: "The ConsoNite singer holding a microphone in a pale blue spotlight", text: "After nine that evening, the ConsoNite singer stepped into the spotlight." }
    ]
  }
];

export default function EditionTimeline() {
  const [selectedYear, setSelectedYear] = useState(2024);
  const edition = editions.find(item => item.year === selectedYear)!;

  return <section id="timeline" className="section edition-timeline">
    <div className="wrap">
      <div className="timeline-heading">
        <div><p className="label">The summit timeline</p><h2>Through the <em>editions.</em></h2></div>
        <div className="edition-choices" role="group" aria-label="Timeline edition">
          {editions.map(item => <button type="button" key={item.year} aria-pressed={edition.year === item.year}
            aria-controls="edition-moments" onClick={() => setSelectedYear(item.year)}>{item.year}</button>)}
        </div>
      </div>
      <ol id="edition-moments" aria-label={edition.year + " timeline"} className="timeline-moments">
        {edition.moments.map(moment => <li key={moment.image}>
          <time dateTime={moment.iso}>{moment.date}</time>
          <div className="timeline-photo"><Image src={"/summit-archive/" + moment.image + ".webp"}
            alt={moment.alt} style={{ objectPosition: moment.position }} fill sizes="(max-width: 720px) 83vw, 29vw"/></div>
          <h3>{moment.title}</h3><p>{moment.text}</p>
        </li>)}
      </ol>
    </div>
  </section>;
}
