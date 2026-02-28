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
  const [mrMsKaalravCounts, setMrMsKaalravCounts] = useState<{
    male: number;
    female: number;
  }>({ male: 0, female: 0 });

  // Fetch ALL registration counts on mount
  useEffect(() => {
    const fetchAllCounts = async () => {
      setFetchingCounts(true);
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

        const { data: mrMsData, error: mrMsError } = await supabase
          .from("registrations")
          .select("is_male, is_female")
          .eq("event_id", 21) // ID 21 is Mr & Ms Kaalrav
          .eq("payment_status", "verified");

        if (mrMsError) {
          console.error("Error fetching Mr & Ms Kaalrav counts:", mrMsError);
        } else if (mrMsData) {
          const maleCount = mrMsData.filter((r) => r.is_male).length;
          const femaleCount = mrMsData.filter((r) => r.is_female).length;
          setMrMsKaalravCounts({ male: maleCount, female: femaleCount });
        }
      } finally {
        setFetchingCounts(false);
      }
    };

    fetchAllCounts();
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

          if (!isEventFull && item.maxParticipants) {
            isEventFull = currentCount >= item.maxParticipants;
          }

          // Special check for Mr & Ms Kaalrav
          if (!isEventFull && item.id === 21 && item.genderLimits) {
            isEventFull =
              mrMsKaalravCounts.male >= item.genderLimits.boys &&
              mrMsKaalravCounts.female >= item.genderLimits.girls;
          }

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

                  if (!isEventFull && selectedEvent.maxParticipants) {
                    isEventFull = currentCount >= selectedEvent.maxParticipants;
                  }

                  // Special check for Mr & Ms Kaalrav
                  if (!isEventFull && selectedEvent.id === 21 && (selectedEvent as any).genderLimits) {
                    isEventFull =
                      mrMsKaalravCounts.male >= (selectedEvent as any).genderLimits.boys &&
                      mrMsKaalravCounts.female >= (selectedEvent as any).genderLimits.girls;
                  }

                  return (
                    <Link
                      to={
                        !isEventFull ? `/register?eventId=${selectedEvent.id}` : "#"
                      }
                      className={`text-sm font-bold block w-full text-center px-5 py-3 rounded-full transition-all
                    ${isEventFull
                          ? "bg-red-500/20 text-red-500 cursor-not-allowed border border-red-500/50"
                          : "bg-[#3B82F6] hover:bg-[#2563EB] text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-600/40"
                        }`}
                      onClick={(e) => {
                        if (isEventFull) e.preventDefault();
                      }}
                    >
                      {isEventFull ? "Slots Full" : "Register Now"}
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
