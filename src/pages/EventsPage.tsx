import EventCard from "../components/EventCard";
import { apiBaseUrl } from "../config/config";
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
} from "lucide-react";
import { Link } from "react-router-dom";

interface EventType {
  id: number;
  eventName: string;
  miniInfo: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  conductingBody: string;
  contactEmail: string;
  contactPhone: string;
  price: number;
  category: string;
  capacity: number;
}

const EventsPage = () => {
  const eventData = [
    {
      id: 1,
      eventName: "RagnaRock – Battle of Bands",
      miniInfo: "A high-voltage showdown where music meets mayhem.",
      description:
        "Bands from across the region compete in an electrifying music battle. Expect powerful performances, crowd energy, and unforgettable moments.",
      date: "2026-03-14",
      time: "18:30",
      venue: "Main Auditorium",
      conductingBody: "Cultural Committee SMIT",
      contactEmail: "ragna@smit.edu.in",
      contactPhone: "+91 98765 10001",
      price: 199,
      category: "Music",
      capacity: 500,
    },
    {
      id: 2,
      eventName: "Mr & Ms Kaalrav",
      miniInfo:
        "A cultural talent and personality contest celebrating diversity.",
      description:
        "A grand personality contest highlighting talent, confidence, and cultural expression through multiple competitive rounds.",
      date: "2026-03-15",
      time: "16:00",
      venue: "Central Stage Arena",
      conductingBody: "Literary & Cultural Club",
      contactEmail: "kaalrav@smit.edu.in",
      contactPhone: "+91 98765 10002",
      price: 149,
      category: "Cultural",
      capacity: 400,
    },
    {
      id: 3,
      eventName: "Fashion Show",
      miniInfo: "An evening of style, creativity, and cultural expression.",
      description:
        "Participants showcase stunning designs and themed collections celebrating innovation and tradition.",
      date: "2026-03-16",
      time: "19:00",
      venue: "Open Air Theatre",
      conductingBody: "Design & Arts Club",
      contactEmail: "fashion@smit.edu.in",
      contactPhone: "+91 98765 10003",
      price: 249,
      category: "Fashion",
      capacity: 350,
    },
    {
      id: 4,
      eventName: "DJ Night",
      miniInfo: "Dance the night away with live DJ performances.",
      description:
        "Top DJs spin the latest hits and EDM tracks for a high-energy night under the stars.",
      date: "2026-03-16",
      time: "21:30",
      venue: "Sports Ground",
      conductingBody: "Student Activity Council",
      contactEmail: "dj@smit.edu.in",
      contactPhone: "+91 98765 10004",
      price: 299,
      category: "Entertainment",
      capacity: 800,
    },
    {
      id: 5,
      eventName: "Hackathon 24H",
      miniInfo: "Code. Build. Innovate. Compete.",
      description:
        "A 24-hour coding marathon where teams build innovative tech solutions to real-world problems.",
      date: "2026-03-17",
      time: "09:00",
      venue: "Tech Block Lab 3",
      conductingBody: "Computer Science Department",
      contactEmail: "hackathon@smit.edu.in",
      contactPhone: "+91 98765 10005",
      price: 99,
      category: "Technical",
      capacity: 150,
    },
    {
      id: 6,
      eventName: "Startup Pitch Fest",
      miniInfo: "Pitch your idea to investors and mentors.",
      description:
        "Aspiring entrepreneurs present their startup ideas to a panel of judges including investors and faculty mentors.",
      date: "2026-03-17",
      time: "14:00",
      venue: "Seminar Hall A",
      conductingBody: "Entrepreneurship Cell",
      contactEmail: "startup@smit.edu.in",
      contactPhone: "+91 98765 10006",
      price: 0,
      category: "Business",
      capacity: 200,
    },
    {
      id: 7,
      eventName: "Esports Championship",
      miniInfo: "Compete in high-intensity gaming battles.",
      description:
        "Gamers compete in popular esports titles for prizes and ultimate bragging rights.",
      date: "2026-03-18",
      time: "11:00",
      venue: "Gaming Arena Block C",
      conductingBody: "Gaming Club",
      contactEmail: "esports@smit.edu.in",
      contactPhone: "+91 98765 10007",
      price: 149,
      category: "Gaming",
      capacity: 250,
    },
    {
      id: 8,
      eventName: "Photography Walk",
      miniInfo: "Capture creativity through your lens.",
      description:
        "A guided photography walk exploring campus beauty and creative storytelling through images.",
      date: "2026-03-18",
      time: "07:00",
      venue: "Campus Main Gate",
      conductingBody: "Photography Club",
      contactEmail: "photo@smit.edu.in",
      contactPhone: "+91 98765 10008",
      price: 49,
      category: "Creative",
      capacity: 100,
    },
  ];

  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);

  const openModal = (event: EventType) => {
    setSelectedEvent(event);
  };

  const callapi = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/home`);
      const data = await response.json();
      console.log("API Response:", data);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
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
          <button
            className="bg-secondaryText px-8 py-2 rounded-full mt-3 font-bold"
            onClick={callapi}
          >
            Browse Now
          </button>
        </div>
      </AnimatedContent>

      {/* Event Grid */}
      <div className="z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-[80%] gap-5">
        {eventData.map((item, index) => (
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
            threshold={0.05}
            delay={0.09 * index}
          >
            <EventCard {...item} onOpen={() => openModal(item)} />
          </AnimatedContent>
        ))}
      </div>

      {/* Modal wala section */}
      <Modal isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)}>
        {selectedEvent && (
          <div className="h-full w-full flex">
            {/* image section */}
            <div className="flex-1 bg-secondaryText/20 rounded-xl">
              <img src="" alt="main image" />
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
                <p className="font-bold text-5xl tracking-tighter mb-3">
                  {selectedEvent.eventName}
                </p>

                {/* time and date */}

                <div className="flex gap-5 mb-3 text-sm">
                  <div className="flex gap-2 items-center ">
                    <Calendar size={16} />
                    <p>{selectedEvent.date}</p>
                  </div>
                  <div className="flex gap-2 items-center ">
                    <Clock size={16} />
                    <p>{selectedEvent.time}</p>
                  </div>
                </div>

                <p className="mb-8 tracking-tight text-sm text-secondaryText/60">
                  {selectedEvent.description}
                </p>
              </AnimatedContent>

              {/* conducting events */}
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
                    <p>Conducting Body</p>
                    <p className="text-sm text-secondaryText">
                      {selectedEvent.conductingBody}
                    </p>
                  </div>
                </div>
              </AnimatedContent>

              {/* contact email */}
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
                <div className=" flex items-center gap-5 mb-2">
                  <Mail size={18} />
                  <div className="">
                    <p>Contact</p>
                    <p className="text-sm text-secondaryText">
                      {selectedEvent.contactEmail}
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
                      {selectedEvent.contactPhone}
                    </p>
                  </div>
                </div>
              </AnimatedContent>

              {/* venuee */}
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
                  <MapPin size={18} />
                  <div className="">
                    <p>Venue</p>
                    <p className="text-sm text-secondaryText">
                      {selectedEvent.venue}
                    </p>
                  </div>
                </div>
              </AnimatedContent>

              {/* price */}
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
                delay={0.5}
              >
                <div className=" flex items-center gap-5 mb-2">
                  <IndianRupee size={18} />
                  <div className="">
                    <p>Price</p>
                    <p className="text-sm text-secondaryText">
                      {selectedEvent.price}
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
