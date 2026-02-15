import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import eventsData from "../assets/json/events.json";
import EventRegisterCard from "@/components/EventRegisterCard";
import GradientText from "@/components/GradientText";
import { supabase } from "@/lib/supabase";

interface EventType {
  id: number;
  name: string;
  eventType: string;
  minTeamSize: number | null;
  maxTeamSize: number | null;
  img: string;
}

const RegisterPage = () => {
  const [searchParams] = useSearchParams();
  const eventIdFromUrl = searchParams.get("eventId");

  const [leaderName, setLeaderName] = useState("");
  const [leaderEmail, setLeaderEmail] = useState("");
  const [leaderPhone, setLeaderPhone] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [isSmit, setIsSmit] = useState(false);

  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);
  const [members, setMembers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (eventIdFromUrl) {
      const found = (eventsData as EventType[]).find(
        (e) => e.id === Number(eventIdFromUrl)
      );
      if (found) {
        setSelectedEvent(found);
        const minMembers = Math.max((found.minTeamSize ?? 1) - 1, 0);
        setMembers(Array(minMembers).fill(""));
      }
    }
  }, [eventIdFromUrl]);

  const handleSelectEvent = (event: EventType) => {
    setSelectedEvent(event);
    const minMembers = Math.max((event.minTeamSize ?? 1) - 1, 0);
    setMembers(Array(minMembers).fill(""));
  };

  const handleMemberChange = (i: number, value: string) => {
    const updated = [...members];
    updated[i] = value;
    setMembers(updated);
  };

  const addMember = () => {
    if (!selectedEvent) return;
    const max = Math.max((selectedEvent.maxTeamSize ?? 1) - 1, 0);
    if (members.length < max) {
      setMembers([...members, ""]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedEvent) {
      alert("Please select an event");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("registrations").insert([
      {
        leader_name: leaderName,
        leader_email: leaderEmail,
        leader_phone: leaderPhone,
        college_name: isSmit ? "SMIT" : collegeName,
        event_id: selectedEvent.id,
        event_name: selectedEvent.name,
        team_members: members,
      },
    ]);

    setLoading(false);

    if (error) {
      alert("Registration failed");
    } else {
      alert("Registered Successfully");
      setLeaderName("");
      setLeaderEmail("");
      setLeaderPhone("");
      setCollegeName("");
      setMembers([]);
    }
  };

  return (
    <div className="min-h-screen w-full flex justify-center pt-32">
      <form
        onSubmit={handleSubmit}
        className="text-primaryText w-full max-w-3xl px-6 mb-40"
      >
        <h2 className="text-center text-4xl font-bold mb-10">
          Registration for <GradientText>KAALRAV'26</GradientText>
        </h2>

        {/* Leader Info */}
        <input
          placeholder="Full Name"
          value={leaderName}
          onChange={(e) => setLeaderName(e.target.value)}
          className="border w-full h-12 rounded-lg px-5 mb-4"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={leaderEmail}
          onChange={(e) => setLeaderEmail(e.target.value)}
          className="border w-full h-12 rounded-lg px-5 mb-4"
          required
        />

        <input
          placeholder="Phone Number"
          value={leaderPhone}
          onChange={(e) => setLeaderPhone(e.target.value)}
          className="border w-full h-12 rounded-lg px-5 mb-4"
          required
        />

        {/* SMIT */}
        <div
          className="flex gap-3 items-center mb-6 cursor-pointer"
          onClick={() => setIsSmit(!isSmit)}
        >
          <input type="checkbox" checked={isSmit} readOnly />
          <p>Are you from SMIT?</p>
        </div>

        {!isSmit && (
          <input
            placeholder="College Name"
            value={collegeName}
            onChange={(e) => setCollegeName(e.target.value)}
            className="border w-full h-12 rounded-lg px-5 mb-6"
          />
        )}

        {/* Event Grid */}
        {!eventIdFromUrl && (
          <>
            <p className="text-lg mb-3">Choose an Event</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {(eventsData as EventType[]).map((event) => (
                <EventRegisterCard
                  key={event.id}
                  {...event}
                  selected={selectedEvent?.id === event.id}
                  onClick={() => handleSelectEvent(event)}
                />
              ))}
            </div>
          </>
        )}

        {/* Team Members */}
        {selectedEvent && (
          <div className="mt-8">
            {members.map((m, i) => (
              <input
                key={i}
                value={m}
                onChange={(e) =>
                  handleMemberChange(i, e.target.value)
                }
                placeholder={`Member ${i + 1}`}
                className="border w-full h-10 rounded-lg px-3 mb-3"
              />
            ))}

            {members.length <
              Math.max((selectedEvent.maxTeamSize ?? 1) - 1, 0) && (
              <button
                type="button"
                onClick={addMember}
                className="text-blue-600 font-semibold mb-6"
              >
                + Add Member
              </button>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-8 w-full bg-blue-600 py-3 rounded-lg text-white font-semibold"
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;