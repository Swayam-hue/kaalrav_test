import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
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
        {/* SMIT */}
        <div
          className="flex gap-4 items-center mb-6 cursor-pointer group"
          onClick={() => setIsSmit(!isSmit)}
        >
          <div className={`size-5 rounded border transition-colors flex items-center justify-center overflow-hidden relative ${isSmit ? "border-transparent" : "border-gray-500 group-hover:border-gray-400"}`}>
            {isSmit && (
              <>
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    backgroundImage: "linear-gradient(90deg, #4f32c2, #c96dd8, #8a76d6)",
                    backgroundSize: "300% 300%",
                  }}
                />
                <Check size={14} className="text-white z-10" strokeWidth={3} />
              </>
            )}
          </div>
          <p className={isSmit ? "font-semibold text-white transition-colors" : "text-gray-400 transition-colors group-hover:text-gray-300"}>
            Are you from SMIT?
          </p>
        </div>

        <AnimatePresence>
          {!isSmit && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20, overflow: "hidden" }}
              animate={{ opacity: 1, height: "auto", y: 0, overflow: "visible" }}
              exit={{ opacity: 0, height: 0, y: -20, overflow: "hidden" }}
              transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
            >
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
                        Γ£ò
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
            </motion.div>
          )}
        </AnimatePresence>

        {/* submit */}
        <div className="mt-10 h-14 relative">
          <AnimatePresence mode="wait">
            {isSmit ? (
              <motion.div
                key="smit-btn"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
              >
                <Link
                  to="/"
                  className="block w-full text-center bg-blue-600 py-3 rounded-lg text-white font-semibold shadow-lg hover:shadow-blue-500/30 transition-shadow"
                >
                  Google Form Register
                </Link>
              </motion.div>
            ) : (
              <motion.div
                key="register-btn"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
              >
                <button className="w-full bg-blue-600 py-3 rounded-lg text-white font-semibold shadow-lg hover:shadow-blue-500/30 transition-shadow">
                  Register
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </form>
    </div>
  );
};

export default RegisterPage;
