"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";

const spreads = [
  {
    tab: "After dark", title: "When the stage lights come on",
    text: "At ConsoNite, the best view depends on where you stand. From the back of the crowd you see a sea of hands. From the stage you can make out the faces in the front row.",
    photos: [
      { src: "/extracted_photos/page_16_img_02_xref641_upscaled_1620x1080.jpg", caption: "ConsoNite from the audience.", alt: "Hands raised in silhouette beneath blue concert lights" },
      { src: "/summit-archive/consonite-stage.webp", caption: "From the stage, 15 February 2026.", alt: "A performer facing the front row under the stage lights" }
    ]
  },
  {
    tab: "Startups", title: "Across the table",
    text: "At the 2025 Startup Expo, finalists from Startup Conclave had stalls of their own. An idea first pitched to a jury could spend the afternoon in the hands of visitors.",
    photos: [
      { src: "/summit-archive/expo-table.webp", caption: "Exhibitors and visitors at Startup Expo.", alt: "Two exhibitors showing items on a table beneath a red canopy" },
      { src: "/summit-archive/drone-prototype.webp", caption: "A closer look at a drone on display.", alt: "A multirotor drone on a display table at the expo" }
    ]
  },
  {
    tab: "Talks", title: "From the front row",
    text: "On 7 February 2025, TEDx VNIT brought mathematics, music and research into the same auditorium. More than 900 people took part in the evening, themed “Waves of Wisdom”.",
    photos: [
      { src: "/summit-archive/tedx-stage.webp", caption: "Onstage at TEDx VNIT, February 2025.", alt: "A TEDx speaker gesturing with both hands onstage" },
      { src: "/summit-archive/tedx-auditorium.webp", caption: "An evening in the auditorium.", alt: "Audience members listening under the auditorium lights" }
    ]
  },
  {
    tab: "IPL Auction", title: "Going once, going twice",
    text: "At IPL Auction, a bid changes the budget for every player still to come. Teams work it out around the table while the auctioneer waits for the next paddle.",
    photos: [
      { src: "/summit-archive/auction-team.webp", caption: "An IPL Auction team, Consortium ’24.", alt: "Team members seated together with their notes at the auction" },
      { src: "/summit-archive/auction-paddle.webp", caption: "A bidder signals from the floor.", alt: "A seated participant raising a white auction paddle" }
    ]
  },
  {
    tab: "Workshops", title: "An idea takes shape",
    text: "At the February 2025 Ideation Bootcamp, teams picked a problem, built a prototype and worked out who might use it. The weekend ended with a pitch and questions from the jury.",
    photos: [
      { src: "/summit-archive/bootcamp-table.webp", caption: "Around the table at Ideation Bootcamp, 2025.", alt: "Participants facing one another across a long conference table" },
      { src: "/summit-archive/bootcamp-presentation.webp", caption: "Presenting to the room.", alt: "Two presenters standing on either side of the lectern" }
    ]
  },
  {
    tab: "Outreach", title: "The classroom edition",
    text: "The 2025 National Entrepreneurship Olympiad gave school students a chance to try out a business idea. Younger teams tackled marketing activities while older students drew up a business model.",
    photos: [
      { src: "/summit-archive/olympiad-classroom.webp", caption: "A classroom session at the Olympiad, 2025.", alt: "School students working at desks during the Olympiad" },
      { src: "/summit-archive/olympiad-hall.webp", caption: "The view from the front of the hall.", alt: "Rows of students seated in the lecture hall facing the lectern" }
    ]
  }
];

export default function CampusJournal() {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const spread = spreads[spreadIndex];
  const photo = photoIndex === null ? null : spread.photos[photoIndex];

  function step(direction: number) {
    setPhotoIndex(current => ((current ?? 0) + direction + spread.photos.length) % spread.photos.length);
  }

  return (
    <section id="thematic-tracks" className="dark section journal">
      <div className="wrap">
        <div className="journal-heading">
          <div><p className="label">The campus photo journal</p><h2>Inside <em>Consortium.</em></h2></div>
          <div className="choices" role="group" aria-label="Choose a photo story">
            {spreads.map((item, index) => (
              <button key={item.tab} aria-pressed={spreadIndex === index} onClick={() => {
                setPhotoIndex(null);
                setSpreadIndex(index);
              }}>{item.tab}</button>
            ))}
          </div>
        </div>
        <div className="journal-spread" key={spread.tab}>
          {spread.photos.map((item, index) => (
            <figure className={index === 0 ? "journal-lead" : "journal-detail"} key={item.src}>
              <button className="journal-image" onClick={() => {
                setPhotoIndex(index);
                dialog.current?.showModal();
              }} aria-label={"Enlarge photograph: " + item.caption}>
                <Image src={item.src} alt={item.alt} fill sizes={index === 0 ? "(max-width: 720px) 90vw, 58vw" : "(max-width: 720px) 66vw, 28vw"}/>
                <Maximize2 size={15} aria-hidden="true"/>
              </button>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
          <div className="journal-copy"><h3>{spread.title}</h3><p>{spread.text}</p></div>
        </div>
      </div>
      <dialog className="journal-viewer" ref={dialog} onClose={() => setPhotoIndex(null)} aria-label="Campus photograph" onKeyDown={e => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}>
        <button className="viewer-close" aria-label="Close photograph" onClick={() => dialog.current?.close()}><X/></button>
        {photo && <>
          <div className="viewer-image"><Image src={photo.src} alt={photo.alt} fill sizes="90vw"/></div>
          <div className="viewer-bar">
            <p aria-live="polite">{photo.caption}</p>
            {spread.photos.length > 1 && <div>
              <button aria-label="Previous photograph" onClick={() => step(-1)}><ArrowLeft size={18}/></button>
              <button aria-label="Next photograph" onClick={() => step(1)}><ArrowRight size={18}/></button>
            </div>}
          </div>
        </>}
      </dialog>
    </section>
  );
}
