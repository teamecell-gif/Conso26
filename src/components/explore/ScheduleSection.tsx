"use client";

import Image from "next/image";
import { useState } from "react";
import { CalendarPlus } from "lucide-react";
import { schedule } from "@/lib/summit-programme";

const days = ["Friday 05", "Saturday 06", "Sunday 07"];
const programmePhotos = [
  { src: "expo-booth", caption: "From the archive · Start-Up Expo", alt: "Startup display at the expo" },
  { src: "auction-at-lectern", caption: "From the archive · IPL Auction, 9 February 2025", alt: "The auctioneer at the lectern in front of the IPL Auction screen" },
  { src: "motorcade-at-night", caption: "From the archive · Motorcycles at Auto Expo", alt: "A row of motorcycles with their headlights on after dark" }
];

export default function ScheduleSection() {
  const [day, setDay] = useState(1);
  const programmePhoto = programmePhotos[day - 1];
  return (
      <section id="schedule" className="paper section"><div className="wrap programme-grid">
        <div><p className="label">Consortium ’27 · 5–7 February 2027</p><h2>Tentative<br/><em>schedule.</em></h2><p className="small">Proposed day-by-day lineup. Session times and venues are to be confirmed.</p>
          <a className="inline-link" href="/consortium-2027.ics" download><CalendarPlus size={16}/> Save summit dates</a>
          <figure className="programme-photo" key={programmePhoto.src}><Image src={"/summit-archive/" + programmePhoto.src + ".webp"} width={780} height={520} alt={programmePhoto.alt} sizes="(max-width: 720px) 90vw, 38vw"/>
            <figcaption>{programmePhoto.caption}</figcaption></figure></div>
        <div><div className="choices day-choices">{days.map((label,i) => <button key={label} aria-pressed={day === i+1} onClick={() => setDay(i+1)}>{label}</button>)}</div>
          {schedule.filter(item => item.day === day).map(item => <div className="session" key={item.title}>
            <div style={{gridColumn: "1 / -1"}}><h3>{item.title}</h3><p>{item.detail}</p></div>
          </div>)}
        </div>
      </div></section>
  );
}
