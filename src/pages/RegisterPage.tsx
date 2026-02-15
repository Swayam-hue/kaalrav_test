import { useState } from "react";
import { Link } from "react-router-dom";
import eventsData from "../assets/json/events.json";
import EventRegisterCard from "@/components/EventRegisterCard";
import GradientText from "@/components/GradientText";

interface EventType {
  id: number;
  name: string;
  minTeamSize: number | null;
  maxTeamSize: number | null;
  eventType: string;
  img: string;
}

const RegisterPage = () => {
  const [isSmit, setIsSmit] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);
  const [members, setMembers] = useState<string[]>([]);

  const commonFields = [
    { label: "Full Name", type: "text" },
    { label: "Email", type: "email" },
    { label: "Phone Number", type: "number" },
  ];

  // when event clicked
  const handleSelectEvent = (event: EventType) => {
    if (selectedEvent?.id === event.id) {
      setSelectedEvent(null);
      setMembers([]);
      return;
    }

    setSelectedEvent(event);

    const minTeam = event.minTeamSize ?? 1;
    const minMembers = Math.max(minTeam - 1, 0);

    setMembers(Array(minMembers).fill(""));
  };

  const handleMemberChange = (i: number, value: string) => {
    const updated = [...members];
    updated[i] = value;
    setMembers(updated);
  };

  const addMember = () => {
    if (!selectedEvent) return;

    const maxMembers = Math.max((selectedEvent.maxTeamSize ?? 1) - 1, 0);

    if (members.length < maxMembers) {
      setMembers([...members, ""]);
    }
  };

  const removeMember = (i: number) => {
    setMembers(members.filter((_, index) => index !== i));
  };

  return (
    <div className="min-h-screen w-full flex justify-center pt-30 md:pt-40 relative">
      {/* decoration images */}
      <img
        src="/images/CornerAsset.png"
        className="absolute size-80 rotate-90 bottom-0 left-0 pointer-events-none opacity-50"
      />
      <img
        src="/images/CornerAsset.png"
        className="absolute size-80 rotate-270 top-0 right-0 pointer-events-none opacity-50"
      />

      <form className="text-primaryText w-full max-w-3xl px-6 mb-40 z-20">
        <h2 className="text-center text-4xl font-bold mb-10">
          Registration for <GradientText>KAALRAV'26</GradientText>
        </h2>

        {/* leader ka fields */}
        {commonFields.map((f, i) => (
          <div key={i} className="mb-4">
            <p className="mb-1">{f.label}</p>
            <input className="border w-full h-12 rounded-lg px-5" />
          </div>
        ))}

        {/* SMIT */}
        <div className="flex gap-4 items-center mb-6">
          <input
            type="checkbox"
            checked={isSmit}
            onChange={(e) => setIsSmit(e.target.checked)}
            className="size-5"
          />
          <p>Are you from SMIT?</p>
        </div>

        {!isSmit && (
          <>
            <div className="mb-6">
              <p className="mb-1">College Name</p>
              <input className="border w-full h-12 rounded-lg px-5" />
            </div>

            {/* EVENTS */}
            <p className="text-lg mb-3">Choose an Event</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {(eventsData as EventType[]).map((item) => (
                <EventRegisterCard
                  key={item.id}
                  name={item.name}
                  eventType={item.eventType}
                  minTeamSize={item.minTeamSize}
                  maxTeamSize={item.maxTeamSize}
                  selected={selectedEvent?.id === item.id}
                  onClick={() => handleSelectEvent(item)}
                  img={item.img}
                />
              ))}
            </div>

            {/* TEAM SECTION */}
            {selectedEvent && (
              <div className="mt-8 border rounded-xl p-5 bg-background/70">
                <p className="font-semibold mb-2">
                  Selected Event: {selectedEvent.name}
                </p>

                <p className="text-sm text-gray-500 mb-4">
                  Leader info is taken from above. Add team members below.
                </p>

                {/* member inputs */}
                {members.map((m, i) => (
                  <div key={i} className="flex gap-2 mb-3">
                    <input
                      value={m}
                      onChange={(e) => handleMemberChange(i, e.target.value)}
                      placeholder={`Member ${i + 1} Name`}
                      className="border w-full h-10 rounded-lg px-3"
                    />

                    <button
                      type="button"
                      onClick={() => removeMember(i)}
                      className="px-3 bg-red-500 text-white rounded-lg"
                    >
                      ✕
                    </button>
                  </div>
                ))}

                {/* add button */}
                {members.length <
                  Math.max((selectedEvent.maxTeamSize ?? 1) - 1, 0) && (
                    <button
                      type="button"
                      onClick={addMember}
                      className="mt-2 text-blue-600 font-semibold"
                    >
                      + Add Member
                    </button>
                  )}
              </div>
            )}
          </>
        )}

        {/* submit */}
        {isSmit ? (
          <Link
            to="/"
            className="block w-full text-center bg-blue-600 py-3 rounded-lg mt-10 text-white"
          >
            Google Form Register
          </Link>
        ) : (
          <button className="w-full bg-blue-600 py-3 rounded-lg mt-10 text-white">
            Register
          </button>
        )}
      </form>
    </div>
  );
};

export default RegisterPage;
