import EventCard from "../components/EventCard";
import AnimatedContent from "@/components/AnimatedContent";
import Modal from "@/components/Modal";
import { useState } from "react";
import {
  Calendar,
  Clock,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  User,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import eventsData from "../assets/json/events.json";

interface EventType {
  id: number;
  name: string;
  maxParticipants: number;
  minTeamSize: number;
  maxTeamSize: number;
  POC: string;
  Number: number;
  description: string;
  genderLimits: {
    boys: number;
    girls: number;
  };
  category: string;
}

const EventsPage = () => {
  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);

  const openModal = (event: EventType) => {
    setSelectedEvent(event);
  };

  return (
    <div className="min-h-screen flex items-center flex-col py-40">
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
          <h1 className="text-primaryText text-5xl font-semibold tracking-tighter">
            Events You Can't Miss
          </h1>
          <p className="text-secondaryText">
            Join us for an unforgettable experience
          </p>
        </div>
      </AnimatedContent>

      {/* Event Grid */}
      <div className="z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-[80%] gap-5">
        {eventsData.map((item, index) => (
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
            delay={0.045 * index}
          >
            <EventCard {...item} onOpen={() => openModal(item)} />
          </AnimatedContent>
        ))}
      </div>

      {/* Modal wala section */}
      <Modal isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)}>
        {selectedEvent && (
          <div className=" flex flex-col md:flex-row z-150">
            {/* image section */}
            <div className="flex-1 bg-secondaryText/20 rounded-xl">
              <img src="" alt="main image" className="h-full w-full" />
            </div>
            {/* text section */}
            <div className=" flex-1 text-primaryText p-10">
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
                <p className="font-bold text-3xl tracking-tighter mb-3">
                  {selectedEvent.name}
                </p>

                {/* time and date */}

                {/* <div className="flex gap-5 mb-3 text-sm">
                  <div className="flex gap-2 items-center ">
                    <Calendar size={16} />
                    <p>{selectedEvent.date}</p>
                  </div>
                  <div className="flex gap-2 items-center ">
                    <Clock size={16} />
                    <p>{selectedEvent.time}</p>
                  </div>
                </div> */}

                <p className="mb-2 tracking-tight text-sm text-secondaryText/60">
                  {selectedEvent.description}
                </p>

                {/* event category */}
                <div className="mb-8 flex gap-3 items-center">
                  {selectedEvent.category === "Solo" ? (
                    <User size={18} />
                  ) : (
                    <Users size={18} />
                  )}
                  <p>{selectedEvent.category}</p>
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
                delay={0.1}
              >
                <div className=" flex items-center gap-5 mb-2">
                  <User size={18} />
                  <div className="">
                    <p>Min Team Size</p>
                    <p className="text-sm text-secondaryText">
                      {selectedEvent.minTeamSize}
                    </p>
                  </div>
                </div>
              </AnimatedContent>

              {/* Max Team Size */}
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
                  <Users size={18} />
                  <div className="">
                    <p>Max Team Size</p>
                    <p className="text-sm text-secondaryText">
                      {selectedEvent.maxTeamSize}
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
                delay={0.1}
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
                delay={0.3}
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
            </div>
            <Link
              to={"/register"}
              className="bg-secondaryText text-sm font-bold absolute bottom-10 right-10 px-5 py-2 rounded-full "
            >
              Register Now
            </Link>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default EventsPage;
