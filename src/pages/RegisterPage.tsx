import { useState, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import eventsData from "../assets/json/events.json";
import EventRegisterCard from "@/components/EventRegisterCard";
import GradientText from "@/components/GradientText";
import { supabase } from "@/lib/supabase";
import { sendConfirmationEmail } from "../email";

interface EventType {
  id: number;
  name: string;
  eventType: string;
  minTeamSize?: number;
  maxTeamSize?: number | null;
  maxParticipants?: number;
  img: string;
  price: number;
}

interface SelectedEventData {
  event: EventType;
  members: string[];
}

const RegisterPage = () => {
  const [searchParams] = useSearchParams();
  const eventIdFromUrl = searchParams.get("eventId");

  const [isSmit, setIsSmit] = useState(false);
  const [selectedEvents, setSelectedEvents] = useState<
    Map<number, SelectedEventData>
  >(new Map());
  const [loading, setLoading] = useState(false);

  // const [registrationCount, setRegistrationCount] = useState<number>(0); // Removed as we use allEventCounts now
  const [allEventCounts, setAllEventCounts] = useState<Record<number, number>>(
    {},
  ); // Map of eventId -> count

  // Form states
  const [leaderName, setLeaderName] = useState("");
  const [leaderEmail, setLeaderEmail] = useState("");
  const [leaderPhone, setLeaderPhone] = useState("");
  const [collegeName, setCollegeName] = useState("");

  // Validation State & Refs
  const [errors, setErrors] = useState<{ email?: string; phone?: string }>({});
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  // Fetch ALL registration counts on mount
  useEffect(() => {
    const fetchAllCounts = async () => {
      const { data, error } = await supabase
        .from("registrations")
        .select("event_id");

      if (error) {
        console.error("Error fetching all registrations:", error);
      } else if (data) {
        const counts: Record<number, number> = {};
        data.forEach((r) => {
          counts[r.event_id] = (counts[r.event_id] || 0) + 1;
        });
        setAllEventCounts(counts);
      }
    };

    fetchAllCounts();
  }, []);

  useEffect(() => {
    if (eventIdFromUrl) {
      const found = (eventsData as EventType[]).find(
        (e) => e.id === Number(eventIdFromUrl),
      );
      if (found) {
        // Check if event is full before auto-selecting
        const currentCount = allEventCounts[found.id] || 0;
        const isEventFull = found.maxParticipants
          ? currentCount >= found.maxParticipants - 1
          : false;

        if (!isEventFull) {
          const minMembers = Math.max((found.minTeamSize ?? 1) - 1, 0);
          setSelectedEvents(
            new Map([
              [found.id, { event: found, members: Array(minMembers).fill("") }],
            ]),
          );
        }
      }
    }
  }, [eventIdFromUrl, allEventCounts]); // Added allEventCounts dependency to check fullness

  const handleSelectEvent = (event: EventType) => {
    setSelectedEvents((prev) => {
      const next = new Map(prev);
      if (next.has(event.id)) {
        next.delete(event.id);
      } else {
        const minMembers = Math.max((event.minTeamSize ?? 1) - 1, 0);
        next.set(event.id, { event, members: Array(minMembers).fill("") });
      }
      return next;
    });
  };

  const handleMemberChange = (eventId: number, i: number, value: string) => {
    setSelectedEvents((prev) => {
      const next = new Map(prev);
      const data = next.get(eventId);
      if (data) {
        const updated = [...data.members];
        updated[i] = value;
        next.set(eventId, { ...data, members: updated });
      }
      return next;
    });
  };

  const addMember = (eventId: number) => {
    setSelectedEvents((prev) => {
      const next = new Map(prev);
      const data = next.get(eventId);
      if (data) {
        const max = Math.max((data.event.maxTeamSize ?? 1) - 1, 0);
        if (data.members.length < max) {
          next.set(eventId, { ...data, members: [...data.members, ""] });
        }
      }
      return next;
    });
  };

  const removeMember = (eventId: number, i: number) => {
    setSelectedEvents((prev) => {
      const next = new Map(prev);
      const data = next.get(eventId);
      if (data) {
        next.set(eventId, {
          ...data,
          members: data.members.filter((_, index) => index !== i),
        });
      }
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedEvents.size === 0) {
      alert("Please select at least one event");
      return;
    }

    // Input Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;
    let newErrors: { email?: string; phone?: string } = {};
    let hasError = false;

    if (!isSmit) {
      if (!emailRegex.test(leaderEmail)) {
        newErrors.email = "Please enter a valid email address.";
        hasError = true;
      }
      if (!phoneRegex.test(leaderPhone)) {
        newErrors.phone = "Please enter a valid 10-digit phone number.";
        hasError = true;
      }
    }

    setErrors(newErrors);

    if (hasError) {
      if (newErrors.email && emailRef.current) {
        emailRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
        emailRef.current.focus();
      } else if (newErrors.phone && phoneRef.current) {
        phoneRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
        phoneRef.current.focus();
      }
      return;
    }

    // Double check if any selected event is full
    for (const [id, { event }] of selectedEvents.entries()) {
      const currentCount = allEventCounts[id] || 0;
      if (event.maxParticipants && currentCount >= event.maxParticipants - 1) {
        alert(`Registration full for ${event.name}. Please deselect it.`);
        return;
      }
    }

    setLoading(true);

    const payloads = Array.from(selectedEvents.values()).map(
      ({ event, members }) => ({
        leader_name: leaderName,
        leader_email: leaderEmail,
        leader_phone: leaderPhone,
        college_name: isSmit ? "SMIT" : collegeName,
        event_id: event.id,
        event_name: event.name,
        team_members: members,
        total_fees: totalPrice,
      }),
    );

    const { error } = await supabase.from("registrations").insert(payloads);

    setLoading(false);

    if (error) {
      alert("Registration failed");
    } else {
      // Send confirmation email
      try {
        await sendConfirmationEmail({
          name: leaderName,
          email: leaderEmail,
          phone: leaderPhone,
          college: isSmit ? "SMIT" : collegeName,
          events: Array.from(selectedEvents.values()).map(
            ({ event, members }) => ({
              eventName: event.name,
              members: members
                .map((m) => m.trim())
                .filter(Boolean)
                .join(", "),
              memberCount:
                members.map((m) => m.trim()).filter(Boolean).length + 1, // +1 for the leader
            }),
          ),
        });
      } catch (emailErr) {
        console.error("Email failed:", emailErr);
      }

      alert("Registered Successfully");
      setLeaderName("");
      setLeaderEmail("");
      setLeaderPhone("");
      setCollegeName("");
      setSelectedEvents(new Map());
      setErrors({});
    }
  };

  // pricing ka code hai
  const totalPrice = Array.from(selectedEvents.values()).reduce(
    (sum, { event }) => sum + (event.price || 0),
    0,
  );

  // Toggle to control registration availability
  const REGISTRATION_OPEN = false;

  if (!REGISTRATION_OPEN) {
    return (
      <div className="min-h-screen w-full flex flex-col justify-center items-center relative overflow-hidden text-center px-4">
        {/* decoration images */}
        <img
          src="/images/CornerAsset.webp"
          className="absolute size-80 rotate-90 bottom-0 left-0 pointer-events-none opacity-50"
          alt="decoration"
        />
        <img
          src="/images/CornerAsset.webp"
          className="absolute size-80 rotate-270 top-0 right-0 pointer-events-none opacity-50"
          alt="decoration"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 max-w-2xl"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            Registration will start <GradientText>soon!</GradientText>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed">
            until then you can find <span className="text-pink-400 font-medium">easter eggs</span> on our site, you might unlock a hidden artist 😉
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex justify-center pt-30 md:pt-40 relative">
      {/* decoration images */}
      <img
        src="/images/CornerAsset.webp"
        className="absolute size-80 rotate-90 bottom-0 left-0 pointer-events-none opacity-50"
      />
      <img
        src="/images/CornerAsset.webp"
        className="absolute size-80 rotate-270 top-0 right-0 pointer-events-none opacity-50"
      />

      <form
        onSubmit={handleSubmit}
        className="text-primaryText w-full max-w-3xl px-6 mb-40 z-20"
      >
        <h2 className="text-center text-4xl font-bold mb-10">
          Registration for <GradientText>KAALRAV'26</GradientText>
        </h2>

        {/* Leader Info Fields */}
        <div className="mb-4">
          <p className="mb-1">Full Name <span className="text-red-500">*</span></p>
          <input
            value={leaderName}
            onChange={(e) => setLeaderName(e.target.value)}
            className="border w-full h-12 rounded-lg px-5 bg-transparent"
            required={!isSmit}
          />
        </div>
        <div className="mb-4">
          <p className="mb-1">Email <span className="text-red-500">*</span></p>
          <input
            ref={emailRef}
            type="email"
            value={leaderEmail}
            onChange={(e) => {
              setLeaderEmail(e.target.value);
              if (errors.email) setErrors(prev => ({ ...prev, email: undefined }));
            }}
            className={`border w-full h-12 rounded-lg px-5 bg-transparent outline-none transition-all ${errors.email ? "!border-red-500 !shadow-[0_0_15px_rgba(255,0,0,0.7)]" : ""}`}
            required={!isSmit}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>
        <div className="mb-4">
          <p className="mb-1">Phone Number <span className="text-red-500">*</span></p>
          <input
            ref={phoneRef}
            value={leaderPhone}
            onChange={(e) => {
              setLeaderPhone(e.target.value);
              if (errors.phone) setErrors(prev => ({ ...prev, phone: undefined }));
            }}
            className={`border w-full h-12 rounded-lg px-5 bg-transparent outline-none transition-all ${errors.phone ? "!border-red-500 !shadow-[0_0_15px_rgba(255,0,0,0.7)]" : ""}`}
            required={!isSmit}
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </div>

        {/* SMIT Toggle */}
        <div
          className="flex gap-4 items-center mb-6 cursor-pointer group"
          onClick={() => setIsSmit(!isSmit)}
        >
          <div
            className={`size-5 rounded border transition-colors flex items-center justify-center overflow-hidden relative ${isSmit ? "border-transparent" : "border-gray-500 group-hover:border-gray-400"}`}
          >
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
                    backgroundImage:
                      "linear-gradient(90deg, #4f32c2, #c96dd8, #8a76d6)",
                    backgroundSize: "300% 300%",
                  }}
                />
                <Check size={14} className="text-white z-10" strokeWidth={3} />
              </>
            )}
          </div>
          <p
            className={
              isSmit
                ? "font-semibold text-white transition-colors"
                : "text-gray-400 transition-colors group-hover:text-gray-300"
            }
          >
            Are you from SMIT?
          </p>
        </div>

        <AnimatePresence>
          {!isSmit && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20, overflow: "hidden" }}
              animate={{
                opacity: 1,
                height: "auto",
                y: 0,
                overflow: "visible",
              }}
              exit={{ opacity: 0, height: 0, y: -20, overflow: "hidden" }}
              transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
            >
              <div className="mb-6">
                <p className="mb-1">College Name <span className="text-red-500">*</span></p>
                <input
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  className="border w-full h-12 rounded-lg px-5 bg-transparent"
                  required
                />
              </div>

              {/* Event Grid */}
              {!eventIdFromUrl && (
                <>
                  <p className="text-lg mb-3">Choose Events <span className="text-red-500">*</span></p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {(eventsData as EventType[]).map((item) => {
                      const currentCount = allEventCounts[item.id] || 0;
                      const isEventFull = item.maxParticipants
                        ? currentCount >= item.maxParticipants - 1
                        : false;
                      const remainingSlots = item.maxParticipants
                        ? Math.max(0, item.maxParticipants - 1 - currentCount)
                        : null;

                      return (
                        <EventRegisterCard
                          key={item.id}
                          {...item}
                          minTeamSize={item.minTeamSize ?? null}
                          maxTeamSize={item.maxTeamSize ?? null}
                          selected={selectedEvents.has(item.id)}
                          disabled={isEventFull}
                          isFull={isEventFull}
                          remainingSlots={remainingSlots}
                          onClick={() => {
                            if (!isEventFull) {
                              handleSelectEvent(item);
                            }
                          }}
                        />
                      );
                    })}
                  </div>
                </>
              )}

              {/* Team Members Sections — one per selected event */}
              {selectedEvents.size > 0 && (
                <div className="mt-8 space-y-6">
                  {Array.from(selectedEvents.entries()).map(
                    ([eventId, { event, members }]) => {
                      // Calculate remaining slots for this specific event to show in the details
                      const currentCount = allEventCounts[eventId] || 0;
                      const remainingSlots = event.maxParticipants
                        ? Math.max(0, event.maxParticipants - 1 - currentCount)
                        : null;

                      return (
                        <div
                          key={eventId}
                          className="border rounded-xl p-5 bg-background/70"
                        >
                          <div className="flex justify-between items-center mb-2">
                            <p className="font-semibold">{event.name}</p>
                            {remainingSlots !== null && (
                              <p
                                className={`text-sm font-semibold ${remainingSlots > 0 ? "text-green-400" : "text-red-500"}`}
                              >
                                {remainingSlots > 0
                                  ? `${remainingSlots} slots remaining`
                                  : "Slot Full"}
                              </p>
                            )}
                          </div>

                          <p className="text-sm text-gray-500 mb-4">
                            {(event.maxTeamSize ?? 1) > 1 ? (
                              "Leader info is taken from above. Add team members below."
                            ) : (
                              <>
                                This is an individual event. No additional team
                                members needed.
                                <br />
                                Please click on Register Button to Register
                              </>
                            )}
                          </p>

                          {/* Member Inputs */}
                          {members.map((m, i) => (
                            <div key={i} className="flex gap-2 mb-3">
                              <input
                                value={m}
                                onChange={(e) =>
                                  handleMemberChange(eventId, i, e.target.value)
                                }
                                placeholder={`Member ${i + 1} Name *`}
                                className="border w-full h-10 rounded-lg px-3 bg-transparent"
                                required
                              />
                              <button
                                type="button"
                                onClick={() => removeMember(eventId, i)}
                                className="px-3 bg-red-500 text-white rounded-lg"
                              >
                                ✕
                              </button>
                            </div>
                          ))}

                          {/* Add Member Button */}
                          {members.length <
                            Math.max((event.maxTeamSize ?? 1) - 1, 0) && (
                              <button
                                type="button"
                                onClick={() => addMember(eventId)}
                                className="mt-2 text-blue-600 font-semibold"
                              >
                                + Add Member
                              </button>
                            )}
                        </div>
                      );
                    },
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/*price batata hai  */}
        <div className=" flex gap-5 text-3xl tracking-tighter font-semibold mt-5">
          <p>Registration Fee : ₹</p>
          <p>{totalPrice}</p>
        </div>

        {/* Submit Button */}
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
                  to="https://docs.google.com/forms/u/0/d/e/1FAIpQLScwfaJinriZTWAXokH32XbMIrtHqqQjJ8lV1XsdzojFo2qEKw/formResponse"
                  target="_blank"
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
                <button
                  type="submit"
                  disabled={loading || selectedEvents.size === 0}
                  className={`w-full py-3 rounded-lg text-white font-semibold shadow-lg transition-shadow outline-none ${loading || selectedEvents.size === 0
                    ? "bg-gray-500 cursor-not-allowed"
                    : "bg-blue-600 hover:shadow-blue-500/30"
                    }`}
                >
                  {loading
                    ? "Registering..."
                    : `Register (${selectedEvents.size} event${selectedEvents.size !== 1 ? "s" : ""})`}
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
