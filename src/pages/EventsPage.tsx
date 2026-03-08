import EventCard from "../components/EventCard";
import Modal from "@/components/Modal";
import { useState } from "react";
import {
  Phone,
  User,
  Clock,
  Calendar,
  IndianRupee,
  MapPin,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import eventsData from "../assets/json/events.json";
import { useEffect } from "react";
import { supabase } from "@/lib/supabase";
import AnimatedContent from "@/components/AnimatedContent";

/**
 * Check if an event has started based on its date and time.
 * Parses the start time from formats like "2:00 PM - 4:30 PM" or "All Day".
 */
function isEventStarted(eventDate: string, eventTime: string): boolean {
  try {
    if (eventTime === "All Day") {
      // For all-day events, consider them started at the start of that day
      const eventDay = new Date(eventDate + "T00:00:00+05:30");
      return new Date() >= eventDay;
    }
    // Extract start time, e.g. "2:00 PM" from "2:00 PM - 4:30 PM"
    const startTimeStr = eventTime.split("-")[0].trim();
    const match = startTimeStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (!match) return false;
    let hours = parseInt(match[1], 10);
    const minutes = parseInt(match[2], 10);
    const ampm = match[3].toUpperCase();
    if (ampm === "PM" && hours !== 12) hours += 12;
    if (ampm === "AM" && hours === 12) hours = 0;
    const eventStart = new Date(
      `${eventDate}T${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00+05:30`
    );
    return new Date() >= eventStart;
  } catch {
    return false;
  }
}

interface EventType {
  id: number;
  name: string;
  eventType: string;
  minTeamSize?: number;
  maxTeamSize?: number | null;
  maxParticipants?: number; // Added maxParticipants
  POC: string;
  Number: number;
  description: string;
  category: string;
  time: string;
  venue: string;
  date: string;
  img: string;
  price: number;
}

const EventsPage = () => {
  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);
  const [fetchingCounts, setFetchingCounts] = useState(true);
  const [allEventCounts, setAllEventCounts] = useState<Record<number, number>>(
    {},
  );
  // Removed mrMsKaalravCounts as it's no longer used

  // Fetch ALL registration counts on mount + auto-refresh every 30s
  useEffect(() => {
    const fetchAllCounts = async (isBackground = false) => {
      if (!isBackground) setFetchingCounts(true);
      try {
        const { data, error } = await supabase
          .from("registrations")
          .select("event_id")
          .eq("payment_status", "verified");

        if (error) {
          console.error("Error fetching all registrations:", error);
        } else if (data) {
          const counts: Record<number, number> = {};
          data.forEach((r) => {
            counts[r.event_id] = (counts[r.event_id] || 0) + 1;
          });
          setAllEventCounts(counts);
        }
      } finally {
        if (!isBackground) setFetchingCounts(false);
      }
    };

    // Initial fetch (shows loading state)
    fetchAllCounts(false);

    // Auto-refresh every 30 seconds (silent background update)
    const intervalId = setInterval(() => fetchAllCounts(true), 30_000);
    return () => clearInterval(intervalId);
  }, []);

  const openModal = (event: EventType) => {
    setSelectedEvent(event);
  };

  return (
    <div className="min-h-screen flex items-center flex-col py-25 md:py-40">
      {/* Header Section */}
      <AnimatedContent
        distance={50}
        direction="horizontal"
        reverse={false}
        duration={0.8}
        ease="power3.out"
        initialOpacity={0}
        animateOpacity
        scale={1}
        threshold={0.05}
        delay={0}
      >
        <div className="text-center max-w-xl z-10 mb-20">
          <h1 className="text-primaryText text-3xl md:text-5xl font-semibold tracking-tighter mb-3">
            Events You Can't Miss
          </h1>
          <p className="text-secondaryText text-sm md:text-md">
            Join us for an unforgettable experience
          </p>
        </div>
      </AnimatedContent>

      {/* Event Grid */}
      <div className="z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-[80%] gap-5">
        {(eventsData as any[]).map((item, index) => {
          const currentCount = allEventCounts[item.id] || 0;
          let isEventFull = (item as any).isFull === 1;
          const registrationClosed = isEventStarted(item.date, item.time) || !!(item as any).registrationClosed;

          if (!isEventFull && item.maxParticipants) {
            isEventFull = currentCount >= item.maxParticipants;
          }

          // Removed special check for Mr & Ms Kaalrav as it now uses maxParticipants directly

          return (
            <AnimatedContent
              key={item.id}
              distance={50}
              direction="vertical"
              reverse={false}
              duration={0.8}
              ease="power3.out"
              initialOpacity={0}
              animateOpacity
              scale={1}
              threshold={0}
              delay={0.03 * index}
            >
              <EventCard
                {...item}
                isFull={!fetchingCounts ? isEventFull : (item as any).isFull === 1}
                registrationClosed={registrationClosed}
                onOpen={() => openModal(item)}
              />
            </AnimatedContent>
          );
        })}
      </div>

      {/* Modal wala section */}
      <Modal isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)}>
        {selectedEvent && (
          <div className=" flex flex-col md:flex-row z-[150]">
            {/* image section */}
            <div className="flex-1 bg-secondaryText/20 rounded-xl">
              <img
                src={selectedEvent.img}
                alt="main image"
                className="object-cover h-full rounded-lg"
              />
            </div>
            {/* text section */}
            <div className="flex-1 text-primaryText relative flex flex-col h-full overflow-hidden">

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto overflow-x-hidden w-full max-w-full p-5 md:p-10 custom-scrollbar touch-pan-y" style={{ WebkitOverflowScrolling: 'touch' }}>
                {/* main title */}
                <AnimatedContent
                  distance={50}
                  direction="vertical"
                  reverse={false}
                  duration={0.8}
                  ease="power3.out"
                  initialOpacity={0}
                  animateOpacity
                  scale={1}
                  threshold={0.05}
                  delay={0.1}
                >
                  <p className="font-bold text-2xl md:text-3xl tracking-tighter mb-2 break-words">
                    {selectedEvent.name}
                  </p>

                  {/* time and date */}
                  <div className="flex flex-wrap gap-x-5 gap-y-2 mb-2 text-sm z-10 relative">
                    <div className="flex gap-2 items-center">
                      <Calendar size={16} />
                      <p>{selectedEvent.date}</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Clock size={16} />
                      <p>{selectedEvent.time}</p>
                    </div>
                  </div>

                  <p className="mb-2 tracking-tight text-sm text-secondaryText/60">
                    {selectedEvent.description}
                  </p>
                </AnimatedContent>

                {/* Venue */}
                <AnimatedContent
                  distance={50}
                  direction="horizontal"
                  reverse={false}
                  duration={0.8}
                  ease="power3.out"
                  initialOpacity={0}
                  animateOpacity
                  scale={1}
                  threshold={0.05}
                  delay={0.1}
                >
                  <div className=" flex items-center gap-5 mb-2">
                    <MapPin size={18} />
                    <div className="">
                      <p>Venue</p>
                      <p className="text-sm text-secondaryText">
                        {selectedEvent.venue}
                      </p>
                    </div>
                  </div>
                </AnimatedContent>

                {/* Min Team Size */}
                <AnimatedContent
                  distance={50}
                  direction="horizontal"
                  reverse={false}
                  duration={0.8}
                  ease="power3.out"
                  initialOpacity={0}
                  animateOpacity
                  scale={1}
                  threshold={0.05}
                  delay={0.2}
                >
                  <div className=" flex items-center gap-5 mb-2 tracking-tighter">
                    <Users size={18} />
                    <div className="">
                      <p>Team Size</p>
                      <p className="text-sm text-secondaryText">
                        {selectedEvent.minTeamSize != null && selectedEvent.maxTeamSize != null && selectedEvent.minTeamSize === selectedEvent.maxTeamSize
                          ? `Fixed Size - ${selectedEvent.minTeamSize}`
                          : `${selectedEvent.minTeamSize ?? 1} - ${selectedEvent.maxTeamSize ?? "∞"}`}
                      </p>
                    </div>
                  </div>
                </AnimatedContent>

                {/* Person Of Contact */}
                <AnimatedContent
                  distance={50}
                  direction="horizontal"
                  reverse={false}
                  duration={0.8}
                  ease="power3.out"
                  initialOpacity={0}
                  animateOpacity
                  scale={1}
                  threshold={0.05}
                  delay={0.3}
                >
                  <div className=" flex items-center gap-5 mb-2">
                    <User size={18} />
                    <div className="">
                      <p>POC</p>
                      <p className="text-sm text-secondaryText">
                        {selectedEvent.POC}
                      </p>
                    </div>
                  </div>
                </AnimatedContent>

                {/* contact ka phjone */}
                <AnimatedContent
                  distance={50}
                  direction="horizontal"
                  reverse={false}
                  duration={0.8}
                  ease="power3.out"
                  initialOpacity={0}
                  animateOpacity
                  scale={1}
                  threshold={0.05}
                  delay={0.4}
                >
                  <div className=" flex items-center gap-5 mb-2">
                    <Phone size={18} />{" "}
                    <div className="">
                      <p>Phone</p>
                      <p className="text-sm text-secondaryText">
                        {selectedEvent.Number}
                      </p>
                    </div>
                  </div>
                </AnimatedContent>

                {/* pricing */}
                <AnimatedContent
                  distance={50}
                  direction="horizontal"
                  reverse={false}
                  duration={0.8}
                  ease="power3.out"
                  initialOpacity={0}
                  animateOpacity
                  scale={1}
                  threshold={0.06}
                  delay={0.4}
                >
                  <div className=" flex items-center gap-5 mb-2">
                    <IndianRupee size={18} />{" "}
                    <div className="">
                      <p>Registration Fee</p>
                      <p className="text-sm text-secondaryText">
                        {selectedEvent.price}
                      </p>
                    </div>
                  </div>
                </AnimatedContent>
              </div>

              {/* Static Footer (Register Button) */}
              <div className="p-4 md:p-6 border-t border-white/10 bg-black/20 backdrop-blur-sm mt-auto">
                {(() => {
                  const currentCount = allEventCounts[selectedEvent.id] || 0;
                  let isEventFull = (selectedEvent as any).isFull === 1;
                  const modalRegistrationClosed = isEventStarted(selectedEvent.date, selectedEvent.time) || !!(selectedEvent as any).registrationClosed;

                  if (!isEventFull && selectedEvent.maxParticipants) {
                    isEventFull = currentCount >= selectedEvent.maxParticipants;
                  }

                  const isDisabled = isEventFull || modalRegistrationClosed;

                  return (
                    <Link
                      to={
                        !isDisabled ? `/register?eventId=${selectedEvent.id}` : "#"
                      }
                      className={`text-sm font-bold block w-full text-center px-5 py-3 rounded-full transition-all
                    ${isDisabled
                          ? "bg-red-500/20 text-red-500 cursor-not-allowed border border-red-500/50"
                          : "bg-[#3B82F6] hover:bg-[#2563EB] text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-600/40"
                        }`}
                      onClick={(e) => {
                        if (isDisabled) e.preventDefault();
                      }}
                    >
                      {modalRegistrationClosed ? "Event Registration Closed" : isEventFull ? "Slots Full" : "Register Now"}
                    </Link>
                  );
                })()}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default EventsPage;
