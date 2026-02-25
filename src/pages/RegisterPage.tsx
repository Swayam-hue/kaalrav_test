import { useState, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Check, AlertCircle } from "lucide-react";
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
  slotDisplay?: string;
  img: string;
  price: number;
  genderLimits?: { boys: number; girls: number };
  googleFormLink?: string;
}

interface Member {
  name: string;
  phone: string;
}

interface SelectedEventData {
  event: EventType;
  members: Member[];
}



const RegisterPage = () => {
  const [searchParams] = useSearchParams();
  const eventIdFromUrl = searchParams.get("eventId");

  const [isSmit, setIsSmit] = useState(false);
  const [selectedEvents, setSelectedEvents] = useState<
    Map<number, SelectedEventData>
  >(new Map());
  const [fetchingCounts, setFetchingCounts] = useState(true);
  const [loading, setLoading] = useState(false);

  const [allEventCounts, setAllEventCounts] = useState<Record<number, number>>(
    {},
  ); // Map of eventId -> count
  const [mrMsKaalravCounts, setMrMsKaalravCounts] = useState<{
    male: number;
    female: number;
  }>({ male: 0, female: 0 });

  // Form states
  const [leaderName, setLeaderName] = useState("");
  const [leaderEmail, setLeaderEmail] = useState("");
  const [leaderPhone, setLeaderPhone] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [leaderGender, setLeaderGender] = useState<"male" | "female" | "">("");

  // Validation State & Refs
  const [errors, setErrors] = useState<{ email?: string; phone?: string }>({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [duplicateEventNames, setDuplicateEventNames] = useState("");
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  // ─── SUBMISSION LOCK (useRef) ─────────────────────────────────────
  // useRef is synchronous — checked at the very top of handleSubmit.
  // This prevents double submissions even if React batches state updates.
  const isSubmittingRef = useRef(false);

  // Member validation state: Map<eventId, Map<memberIndex, errorString>>
  const [memberErrors, setMemberErrors] = useState<Record<string, string>>({});

  // Fetch ALL registration counts on mount
  useEffect(() => {
    const fetchAllCounts = async () => {
      setFetchingCounts(true);
      try {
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

        const { data: mrMsData, error: mrMsError } = await supabase
          .from("registrations")
          .select("is_male, is_female")
          .eq("event_id", 21); // ID 21 is Mr & Ms Kaalrav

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

  useEffect(() => {
    if (eventIdFromUrl) {
      const found = (eventsData as EventType[]).find(
        (e) => e.id === Number(eventIdFromUrl),
      );
      if (found) {
        // Check if event is full before auto-selecting
        const currentCount = allEventCounts[found.id] || 0;
        let isEventFull = (found as any).isFull === 1;
        if (!isEventFull && found.maxParticipants) {
          isEventFull = currentCount >= found.maxParticipants;
        }

        if (!fetchingCounts && !isEventFull) {
          const minMembers = Math.max((found.minTeamSize ?? 1) - 1, 0);
          setSelectedEvents(
            new Map([
              [found.id, { event: found, members: Array.from({ length: minMembers }, () => ({ name: "", phone: "" })) }],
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
        next.set(event.id, { event, members: Array.from({ length: minMembers }, () => ({ name: "", phone: "" })) });
      }
      return next;
    });
  };

  const handleMemberChange = (eventId: number, i: number, field: "name" | "phone", value: string) => {
    setSelectedEvents((prev) => {
      const next = new Map(prev);
      const data = next.get(eventId);
      if (data) {
        const updated = [...data.members];
        updated[i] = { ...updated[i], [field]: value };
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
          next.set(eventId, { ...data, members: [...data.members, { name: "", phone: "" }] });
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

    // ── Ref-based lock: prevents double submissions from
    // double-clicks, Strict Mode, or rapid re-renders ──
    if (isSubmittingRef.current) {
      console.warn("⚠️ Submission blocked: already in progress");
      return;
    }
    isSubmittingRef.current = true;

    try {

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
        if (!leaderName.trim()) {
          alert("Please enter your full name.");
          hasError = true;
        }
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

      // ── Live server-side slot re-check before inserting ──────────────────
      // Re-fetch the CURRENT counts from Supabase so we never rely on
      // potentially stale local state (fixes mobile race condition).
      const selectedEventIds = Array.from(selectedEvents.keys());
      const { data: liveCountsData, error: liveCountsError } = await supabase
        .from("registrations")
        .select("event_id")
        .in("event_id", selectedEventIds);

      if (liveCountsError) {
        console.error("Error fetching live slot counts:", liveCountsError);
        alert("Could not verify slot availability. Please try again.");
        return;
      }

      // Build a fresh counts map from the live data
      const liveCounts: Record<number, number> = {};
      (liveCountsData || []).forEach((r) => {
        liveCounts[r.event_id] = (liveCounts[r.event_id] || 0) + 1;
      });

      // Also fetch live gender counts for Mr & Ms Kaalrav if selected
      let liveMrMsCounts = { male: mrMsKaalravCounts.male, female: mrMsKaalravCounts.female };
      if (selectedEvents.has(21)) {
        const { data: mrMsLive, error: mrMsLiveErr } = await supabase
          .from("registrations")
          .select("is_male, is_female")
          .eq("event_id", 21);
        if (!mrMsLiveErr && mrMsLive) {
          liveMrMsCounts = {
            male: mrMsLive.filter((r) => r.is_male).length,
            female: mrMsLive.filter((r) => r.is_female).length,
          };
        }
      }

      // Double check if any selected event is full using live counts
      for (const [id, { event }] of selectedEvents.entries()) {
        const currentCount = liveCounts[id] || 0;
        let isEventFull = (event as any).isFull === 1;
        if (!isEventFull && event.maxParticipants) {
          isEventFull = currentCount >= event.maxParticipants - (event.id === 21 ? 1 : 0);
        }

        if (isEventFull) {
          alert(`Slots just filled up for "${event.name}". Please deselect it and try again.`);
          // Sync local state with fresh counts so UI updates immediately
          setAllEventCounts((prev) => ({ ...prev, ...liveCounts }));
          return;
        }
        // Check gender limits for Mr & Ms Kaalrav (ID 21)
        if (id === 21 && event.genderLimits) {
          if (!leaderGender) {
            alert("Please select your gender for Mr & Ms Kaalrav.");
            return;
          }
          if (
            leaderGender === "male" &&
            liveMrMsCounts.male >= event.genderLimits.boys
          ) {
            alert("Male slots are full for Mr & Ms Kaalrav.");
            setMrMsKaalravCounts(liveMrMsCounts);
            return;
          }
          if (
            leaderGender === "female" &&
            liveMrMsCounts.female >= event.genderLimits.girls
          ) {
            alert("Female slots are full for Mr & Ms Kaalrav.");
            setMrMsKaalravCounts(liveMrMsCounts);
            return;
          }
        }
      }


      // Check for duplicate registrations
      const { data: existingRegistrations, error: checkError } = await supabase
        .from("registrations")
        .select("event_name")
        .eq("leader_email", leaderEmail)
        .in("event_id", Array.from(selectedEvents.keys()));

      if (checkError) {
        console.error("Error checking for duplicate registrations:", checkError);
        alert("Error checking registration status. Please try again.");
        return;
      }

      if (existingRegistrations && existingRegistrations.length > 0) {
        const registeredEventNames = existingRegistrations
          .map((r) => r.event_name)
          .join(", ");

        setDuplicateEventNames(registeredEventNames);
        setShowErrorModal(true);
        return;
      }

      // Check for empty names and valid phones in members
      let hasMemberError = false;
      const newMemberErrors: Record<string, string> = {};

      for (const [eventId, { members }] of selectedEvents.entries()) {
        members.forEach((m, index) => {
          // Name validation
          if (!m.name.trim()) {
            newMemberErrors[`${eventId}-${index}-name`] = "Name is required.";
            hasMemberError = true;
          }

          // Phone validation
          if (!m.phone.trim()) {
            newMemberErrors[`${eventId}-${index}-phone`] = "Phone number is required.";
            hasMemberError = true;
          } else if (!/^\d{10}$/.test(m.phone.trim())) {
            newMemberErrors[`${eventId}-${index}-phone`] = "Please enter a valid 10-digit phone number.";
            hasMemberError = true;
          }
        });
      }

      if (hasMemberError) {
        setMemberErrors(newMemberErrors);
        // Optional: scroll to first error
        return;
      }

      setMemberErrors({}); // Clear errors if passed

      setLoading(true);

      const payloads = Array.from(selectedEvents.values()).map(
        ({ event, members }) => ({
          leader_name: leaderName,
          leader_email: leaderEmail,
          leader_phone: leaderPhone,
          college_name: isSmit ? "SMIT" : collegeName,
          event_id: event.id,
          event_name: event.name,
          team_members: members, // Now verified to be array of objects
          total_fees: totalPrice,
          is_male: event.id === 21 ? leaderGender === "male" : false,
          is_female: event.id === 21 ? leaderGender === "female" : false,
        }),
      );

      const { error } = await supabase.from("registrations").insert(payloads);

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
                  .map((m) => `${m.name.trim()} (${m.phone.trim()})`)
                  .filter(str => str.length > 3)
                  .join(", "),
                memberCount:
                  members.filter((m) => m.name.trim()).length + 1,
                // Pass gender for Mr & Ms Kaalrav
                ...(event.id === 21 && leaderGender ? { gender: leaderGender as "male" | "female" } : {}),
              }),
            ),
          });
        } catch (emailErr) {
          console.error("❌ Confirmation email failed:", emailErr);
          // Registration is already saved in Supabase — email failure
          // should not block the success flow.
        }


        setLoading(false);
        // Update local state for remaining slots before clearing selected events
        setAllEventCounts((prev) => {
          const newCounts = { ...prev };
          selectedEvents.forEach((_, eventId) => {
            newCounts[eventId] = (newCounts[eventId] || 0) + 1;
          });
          return newCounts;
        });

        if (selectedEvents.has(21)) {
          setMrMsKaalravCounts((prev) => ({
            male: prev.male + (leaderGender === "male" ? 1 : 0),
            female: prev.female + (leaderGender === "female" ? 1 : 0),
          }));
        }

        // alert("Registered Successfully"); // Replaced by modal
        setShowSuccessModal(true);
        setLeaderGender("");
        setLeaderName("");
        setLeaderEmail("");
        setLeaderPhone("");
        setCollegeName("");
        setSelectedEvents(new Map());
        setErrors({});
      }

    } finally {
      // ── Release submission lock ──
      isSubmittingRef.current = false;
    }
  };

  // pricing ka code hai
  const totalPrice = Array.from(selectedEvents.values()).reduce(
    (sum, { event }) => sum + (event.price || 0),
    0,
  );

  // Toggle to control registration availability
  const REGISTRATION_OPEN = true;

  if (!REGISTRATION_OPEN) {
    return (
      <div className="min-h-screen w-full flex flex-col justify-center items-center relative overflow-hidden text-center px-4">
        {/* decoration images */}
        <img
          src="https://ik.imagekit.io/aursh/assets/images/CornerAsset.webp"
          className="absolute size-80 rotate-90 bottom-0 left-0 pointer-events-none opacity-50"
          alt="decoration"
        />
        <img
          src="https://ik.imagekit.io/aursh/assets/images/CornerAsset.webp"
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
            until then you can find <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noopener noreferrer" className="text-pink-400 font-medium">easter eggs</a> on our site, you might unlock a hidden artist 😉
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex justify-center pt-30 md:pt-40 relative">
      {/* decoration images */}
      <img
        src="https://ik.imagekit.io/aursh/assets/images/CornerAsset.webp"
        className="absolute size-80 rotate-90 bottom-0 left-0 pointer-events-none opacity-50"
      />
      <img
        src="https://ik.imagekit.io/aursh/assets/images/CornerAsset.webp"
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
            </motion.div>
          )}
        </AnimatePresence>

        {/* Event Grid - Visible to ALL */}
        {!eventIdFromUrl && (
          <>
            <p className="text-lg mb-3">Choose Events <span className="text-red-500">*</span></p>


            {/* Loading skeleton — shown while slot counts are being fetched */}
            {fetchingCounts ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {(eventsData as any[]).map((item) => (
                  <div
                    key={item.id}
                    className="border border-secondaryText/30 bg-background/50 rounded-xl px-5 py-3 animate-pulse"
                  >
                    <div className="h-5 bg-white/10 rounded mb-3 w-3/4" />
                    <div className="h-4 bg-white/10 rounded w-1/3 mb-3" />
                    <div className="h-4 bg-white/10 rounded w-1/2" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {(eventsData as any[]).map((item) => {
                  const currentCount = allEventCounts[item.id] || 0;
                  let isEventFull = item.isFull === 1;

                  if (!isEventFull && item.maxParticipants) {
                    isEventFull = currentCount >= item.maxParticipants - (item.id === 21 ? 1 : 0);
                  }

                  // Special check for Mr & Ms Kaalrav
                  if (!isEventFull && item.id === 21 && item.genderLimits) {
                    isEventFull =
                      mrMsKaalravCounts.male >= item.genderLimits.boys &&
                      mrMsKaalravCounts.female >= item.genderLimits.girls;
                  }

                  const remainingSlots = !isSmit
                    ? (item.slotDisplay
                      ? item.slotDisplay
                      : item.maxParticipants
                        ? Math.max(0, item.maxParticipants - (item.id === 21 ? 1 : 0) - currentCount)
                        : item.genderLimits
                          ? null
                          : "∞")
                    : null;

                  // Calculate custom stats for Mr & Ms Kaalrav (ID 21)
                  let customStats: React.ReactNode = undefined;
                  if (!isSmit && item.id === 21 && item.genderLimits) {
                    const maleAvailable = Math.max(0, item.genderLimits.boys - mrMsKaalravCounts.male);
                    const femaleAvailable = Math.max(0, item.genderLimits.girls - mrMsKaalravCounts.female);

                    customStats = (
                      <div className="flex flex-col text-xs font-semibold gap-0.5">
                        <span className={maleAvailable > 0 ? "text-blue-400" : "text-red-500"}>
                          Male - {maleAvailable > 0 ? `${maleAvailable} seats available` : "Full"}
                        </span>
                        <span className={femaleAvailable > 0 ? "text-pink-400" : "text-red-500"}>
                          Female - {femaleAvailable > 0 ? `${femaleAvailable} seats available` : "Full"}
                        </span>
                      </div>
                    );
                  }

                  // isEventFull is now only evaluated AFTER fetchingCounts is false,
                  // so these guards are always based on confirmed server data.
                  const cardDisabled = !isSmit && (item.isFull === 1 || isEventFull);

                  return (
                    <EventRegisterCard
                      key={item.id}
                      {...item}
                      minTeamSize={item.minTeamSize ?? null}
                      maxTeamSize={item.maxTeamSize ?? null}
                      selected={selectedEvents.has(item.id)}
                      disabled={cardDisabled}
                      isFull={cardDisabled}
                      remainingSlots={remainingSlots}
                      customStats={customStats}
                      onClick={() => {
                        if (!cardDisabled) {
                          handleSelectEvent(item);
                        }
                      }}
                    />
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* SMIT Specific: Show Google Form Links for Selected Events */}
        {isSmit && selectedEvents.size > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-8 space-y-4"
          >
            <p className="text-lg font-semibold mb-3">Complete Registration</p>
            <p className="text-sm text-gray-400 mb-4">Please submit the Google Form for each event you selected.</p>

            {Array.from(selectedEvents.values()).map(({ event }) => (
              <div key={event.id} className="border border-blue-500/30 bg-blue-500/10 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <p className="font-semibold text-lg">{event.name}</p>
                  <p className="text-sm text-gray-400">Registration for SMIT Students</p>
                </div>
                <Link
                  to={event.googleFormLink || "#"}
                  target="_blank"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors whitespace-nowrap"
                >
                  Go to Google Form →
                </Link>
              </div>
            ))}
          </motion.div>
        )}

        <AnimatePresence>
          {!isSmit && (
            <motion.div
              initial={{ opacity: 0, height: 0, overflow: "hidden" }}
              animate={{ opacity: 1, height: "auto", overflow: "visible" }}
              exit={{ opacity: 0, height: 0, overflow: "hidden" }}
            >



              {/* Team Members Sections — one per selected event */}
              {selectedEvents.size > 0 && (
                <div className="mt-8 space-y-6">
                  {Array.from(selectedEvents.entries()).map(
                    ([eventId, { event, members }]) => {
                      // Calculate remaining slots for this specific event to show in the details
                      const currentCount = allEventCounts[eventId] || 0;
                      const remainingSlots = event.slotDisplay
                        ? event.slotDisplay
                        : event.maxParticipants
                          ? Math.max(0, event.maxParticipants - (event.id === 21 ? 1 : 0) - currentCount)
                          : "∞";

                      return (
                        <div
                          key={eventId}
                          className="border rounded-xl p-5 bg-background/70"
                        >
                          <div className="flex justify-between items-center mb-2">
                            <p className="font-semibold">{event.name}</p>
                            {remainingSlots !== null && (
                              <p
                                className={`text-sm font-semibold ${typeof remainingSlots === "string"
                                  ? "text-cyan-400"
                                  : remainingSlots > 0 ? "text-green-400" : "text-red-500"
                                  }`}
                              >
                                {typeof remainingSlots === "string"
                                  ? remainingSlots
                                  : remainingSlots > 0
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
                              </>

                            )}
                          </p>

                          {/* Gender Selection for Mr & Ms Kaalrav - inside the card */}
                          {eventId === 21 && event.genderLimits && (
                            <div className="mt-4 border-t pt-4 border-white/10">
                              <p className="mb-2 font-semibold">Please select your Gender <span className="text-red-500">*</span></p>
                              <div className="flex gap-6">
                                <label className="flex items-center gap-2 cursor-pointer hover:text-blue-400 transition-colors">
                                  <input
                                    type="radio"
                                    name="gender"
                                    value="male"
                                    checked={leaderGender === "male"}
                                    onChange={(e) => setLeaderGender(e.target.value as "male")}
                                    className="w-4 h-4 accent-blue-600"
                                    required
                                  />
                                  Male
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer hover:text-pink-400 transition-colors">
                                  <input
                                    type="radio"
                                    name="gender"
                                    value="female"
                                    checked={leaderGender === "female"}
                                    onChange={(e) => setLeaderGender(e.target.value as "female")}
                                    className="w-4 h-4 accent-pink-500"
                                    required
                                  />
                                  Female
                                </label>
                              </div>
                            </div>
                          )}

                          {/* Member Inputs */}
                          {members.map((m, i) => (
                            <div key={i} className="flex gap-2 mb-3 items-start">
                              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2">
                                <div>
                                  <input
                                    value={m.name}
                                    onChange={(e) => {
                                      handleMemberChange(eventId, i, "name", e.target.value);
                                      if (memberErrors[`${eventId}-${i}-name`]) {
                                        setMemberErrors(prev => {
                                          const next = { ...prev };
                                          delete next[`${eventId}-${i}-name`];
                                          return next;
                                        });
                                      }
                                    }}
                                    placeholder={`Member ${i + 1} Name *`}
                                    className={`border w-full h-10 rounded-lg px-3 bg-transparent transition-all ${memberErrors[`${eventId}-${i}-name`] ? "!border-red-500 !shadow-[0_0_15px_rgba(255,0,0,0.7)]" : ""}`}
                                    required
                                  />
                                  {memberErrors[`${eventId}-${i}-name`] && <p className="text-red-500 text-xs mt-1">{memberErrors[`${eventId}-${i}-name`]}</p>}
                                </div>
                                <div>
                                  <input
                                    value={m.phone}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      if (/^\d*$/.test(val) && val.length <= 10) {
                                        handleMemberChange(eventId, i, "phone", val);
                                        if (memberErrors[`${eventId}-${i}-phone`]) {
                                          setMemberErrors(prev => {
                                            const next = { ...prev };
                                            delete next[`${eventId}-${i}-phone`];
                                            return next;
                                          });
                                        }
                                      }
                                    }}
                                    type="tel"
                                    placeholder={`Member ${i + 1} Phone *`}
                                    className={`border w-full h-10 rounded-lg px-3 bg-transparent transition-all ${memberErrors[`${eventId}-${i}-phone`] ? "!border-red-500 !shadow-[0_0_15px_rgba(255,0,0,0.7)]" : ""}`}
                                    required
                                  />
                                  {memberErrors[`${eventId}-${i}-phone`] && <p className="text-red-500 text-xs mt-1">{memberErrors[`${eventId}-${i}-phone`]}</p>}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeMember(eventId, i)}
                                className="px-3 py-2 bg-red-500 text-white rounded-lg self-start"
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
        <div className="text-2xl tracking-tighter font-semibold mt-5">
          Registration Fee : ₹ {isSmit ? 0 : totalPrice}
        </div>


        {/* Terms & Conditions Notice */}
        {!isSmit && (
          <p className="mt-8 text-center text-sm md:text-base text-gray-200 leading-relaxed font-medium">
            📋 Please read the{" "}
            <a
              href="https://ik.imagekit.io/aursh/assets/rulebook/KAALRAV%202026%20RULEBOOK_20260223_234207_0000_compressed.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-400 underline underline-offset-4 decoration-pink-400/50 hover:text-pink-300 hover:decoration-pink-300 transition-colors font-semibold"
            >
              rulebook
            </a>{" "}
            before registering for the event(s).
          </p>
        )}

        {/* Submit Button - Only for non-SMIT */}
        <div className="mt-6 h-14 relative">
          <AnimatePresence mode="wait">
            {!isSmit && (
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

        {/* Payment & Confirmation Notices */}
        {!isSmit && (
          <div className="mt-6 space-y-3">
            <div className="flex items-start gap-3 px-4 py-3 rounded-lg border border-amber-500/20 bg-amber-500/5">
              <span className="text-amber-400 text-lg leading-none mt-0.5">💳</span>
              <p className="text-sm text-amber-200/90 leading-relaxed">
                Final payment to be done at the <span className="font-semibold text-amber-300">reception desk</span> before the event.
              </p>
            </div>
            <div className="flex items-start gap-3 px-4 py-3 rounded-lg border border-blue-500/20 bg-blue-500/5">
              <span className="text-blue-400 text-lg leading-none mt-0.5">✉️</span>
              <p className="text-sm text-blue-200/90 leading-relaxed">
                Email confirmation will <span className="font-semibold text-blue-300">finalise the registration</span> only.
              </p>
            </div>
          </div>
        )}
      </form>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowSuccessModal(false)}
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-[#1a1a1a] border border-gray-700 p-8 rounded-2xl shadow-2xl max-w-md w-full text-center z-10 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

              <div className="mx-auto w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                <Check className="text-green-500 w-8 h-8" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Registration Successful!
              </h3>

              <p className="text-gray-300 mb-8 leading-relaxed">
                Thank you for registering in the event, please check the email sent on your registered mail id for further process.
              </p>

              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-blue-500/25"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Error Modal */}
      <AnimatePresence>
        {showErrorModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowErrorModal(false)}
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-[#1a1a1a] border border-red-500/50 p-8 rounded-2xl shadow-2xl max-w-md w-full text-center z-10 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-orange-500 to-red-500" />

              <div className="mx-auto w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mb-6">
                <AlertCircle className="text-red-500 w-8 h-8" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Registration Failed
              </h3>

              <p className="text-gray-300 mb-8 leading-relaxed">
                This email is already registered for the event(s): <br />
                <span className="text-red-400 font-semibold">{duplicateEventNames}</span>
              </p>

              <button
                onClick={() => setShowErrorModal(false)}
                className="w-full py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-red-500/25"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div >
  );
};

export default RegisterPage;
