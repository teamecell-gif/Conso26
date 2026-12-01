"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { allEvents } from "@/lib/events";


export default function EventsPage() {
    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-conso-red selection:text-white">
            <Navbar />

            <div className="pt-32 pb-20 px-6 container mx-auto">
                <div className="text-center mb-20">
                    <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 uppercase tracking-tight">
                        All <span className="text-conso-red">Events</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Discover the challenges, workshops, and simulations designed to test your mettle.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {allEvents.map((event, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden border border-white/10 bg-[#191919] transition-colors duration-300 hover:border-conso-red min-h-[300px] flex flex-col"
                        >

                            {event.image && (
                                <div className="relative h-48 w-full overflow-hidden bg-[#111]">
                                    <Image
                                        src={event.image}
                                        alt={`${event.title} at Consortium`}
                                        fill
                                        sizes="(min-width: 768px) 50vw, 100vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                                    />
                                </div>
                            )}

                            <div className="relative z-10 p-8 flex flex-col h-full">
                                <div className="flex justify-between items-start mb-6">
                                    <span className="px-4 py-1.5 text-xs font-mono border border-white/20 rounded-full bg-black/50 backdrop-blur-md uppercase tracking-wider group-hover:border-conso-red/50 transition-colors">
                                        {event.category}
                                    </span>
                                    <ArrowUpRight className="text-white/40 group-hover:text-conso-red group-hover:scale-125 transition-all duration-300" />
                                </div>

                                <div className="flex items-center gap-4 mb-4">
                                    <h3 className="text-3xl font-bold group-hover:text-conso-red transition-colors">
                                        {event.title}
                                    </h3>
                                </div>

                                <div className="h-px w-full bg-white/10 mb-4" />

                                <p className="text-gray-300 text-lg leading-relaxed mb-auto">
                                    {event.description}
                                </p>

                                <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap justify-between items-center gap-6">
                                    <div className="flex flex-wrap gap-6 text-sm font-mono text-white/60">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={16} className="text-conso-red" />
                                            {event.date}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin size={16} className="text-conso-red" />
                                            {event.location}
                                        </div>
                                    </div>

                                    {event.link && <a
                                        href={event.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-6 py-2 bg-white/5 hover:bg-conso-red border border-white/10 text-white text-sm font-bold uppercase tracking-wider transition-all transform hover:scale-105"
                                    >
                                        Visit event website
                                    </a>}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </main>
    );
}
