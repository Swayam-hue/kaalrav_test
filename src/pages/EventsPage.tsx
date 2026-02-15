import { useState } from "react";
import { Phone, Clock, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import EventCard from "../components/EventCard";
import Modal from "@/components/Modal";
import eventsData from "../assets/json/events.json";

interface EventType {
  id: number;
  name: string;
  eventType: string;
  minTeamSize?: number;
  maxTeamSize?: number | null;
  POC: string;
  Number: number;
  description: string;
  category: string;
  time: string;
  venue: string;
  date: string;
  img: string;
}

const EventsPage = () => {
  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);

  return (
    <div className="min-h-screen flex flex-col items-center py-32">
      <div className="z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-[80%] gap-5">
        {(eventsData as EventType[]).map((event) => (
          <EventCard
            key={event.id}
            {...event}
            onOpen={() => setSelectedEvent(event)}
          />
        ))}
      </div>

      <Modal isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)}>
        {selectedEvent && (
          <div className="flex flex-col md:flex-row relative">
            <div className="flex-1 bg-secondaryText/20 rounded-xl">
              <img
                src={selectedEvent.img}
                alt={selectedEvent.name}
                className="object-cover h-full rounded-lg"
              />
            </div>

            <div className="flex-1 text-primaryText p-10">
              <p className="font-bold text-3xl mb-3">
                {selectedEvent.name}
              </p>

              <div className="flex gap-6 mb-3 text-sm">
                <div className="flex gap-2 items-center">
                  <Calendar size={16} />
                  {selectedEvent.date}
                </div>
                <div className="flex gap-2 items-center">
                  <Clock size={16} />
                  {selectedEvent.time}
                </div>
              </div>

              <p className="mb-4 text-sm text-secondaryText">
                {selectedEvent.description}
              </p>

              <div className="mb-2">
                <p className="font-semibold">Venue</p>
                <p className="text-sm text-secondaryText">
                  {selectedEvent.venue}
                </p>
              </div>

              <div className="mb-2">
                <p className="font-semibold">Team Size</p>
                <p className="text-sm text-secondaryText">
                  {selectedEvent.minTeamSize} - {selectedEvent.maxTeamSize}
                </p>
              </div>

              <div className="mb-2">
                <p className="font-semibold">POC</p>
                <p className="text-sm text-secondaryText">
                  {selectedEvent.POC}
                </p>
              </div>

              <div className="mb-6 flex items-center gap-2">
                <Phone size={16} />
                {selectedEvent.Number}
              </div>

              <Link
                to={`/register?eventId=${selectedEvent.id}`}
                className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold"
              >
                Register Now
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default EventsPage;