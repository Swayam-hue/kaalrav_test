import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Check, AlertCircle, ChevronDown, Search } from "lucide-react";
import eventsData from "../assets/json/events.json";
import EventRegisterCard from "@/components/EventRegisterCard";
import GradientText from "@/components/GradientText";
import { supabase } from "@/lib/supabase";
import { QRCodeSVG } from "qrcode.react";
import { getAllCollegeNames, getCollegeEventLimit } from "@/utils/eventNameMapping";

const ALL_COLLEGE_NAMES = getAllCollegeNames();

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

  // Per-college-per-event counts (fetched live when college changes)
  const [collegeEventCounts, setCollegeEventCounts] = useState<Record<number, number>>({});


  // Form states
  const [leaderName, setLeaderName] = useState("");
  const [leaderEmail, setLeaderEmail] = useState("");
  const [leaderPhone, setLeaderPhone] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [leaderGender, setLeaderGender] = useState<"male" | "female" | "">("");
  const [needsAccommodation, setNeedsAccommodation] = useState(false);

  // ─── COLLEGE DROPDOWN STATES ───────────────────────────────────────
  const [collegeSearch, setCollegeSearch] = useState("");
  const [showCollegeDropdown, setShowCollegeDropdown] = useState(false);
  const [isOtherCollege, setIsOtherCollege] = useState(false);
  const [collegeError, setCollegeError] = useState("");
  const [collegeLimitError, setCollegeLimitError] = useState("");
  const [customColleges, setCustomColleges] = useState<string[]>([]);
  const collegeDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (collegeDropdownRef.current && !collegeDropdownRef.current.contains(e.target as Node)) {
        setShowCollegeDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const normalizeCollegeName = (name: string) =>
    name.toLowerCase().replace(/[^a-z0-9]/g, " ").replace(/\s+/g, " ").trim();

  const combinedColleges = Array.from(new Set([...ALL_COLLEGE_NAMES, ...customColleges])).sort();
  const searchNormalized = normalizeCollegeName(collegeSearch);
  const filteredColleges = collegeSearch.trim()
    ? combinedColleges.filter((c) => normalizeCollegeName(c).includes(searchNormalized))
    : combinedColleges;

  // Validation State & Refs
  const [errors, setErrors] = useState<{ email?: string; phone?: string }>({});
  const [emailValidating, setEmailValidating] = useState(false);
  const [emailValid, setEmailValid] = useState<boolean | null>(null); // null = unchecked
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

  // ─── BONAFIDE UPLOAD STATE ────────────────────────────────────────
  const [hasUploadedBonafide, setHasUploadedBonafide] = useState(false);

  // ─── PAYMENT STEP STATES ──────────────────────────────────────────
  const [showPaymentStep, setShowPaymentStep] = useState(false);
  const [utrNumber, setUtrNumber] = useState("");
  const [utrError, setUtrError] = useState("");
  const [paymentSubmitting, setPaymentSubmitting] = useState(false);
  // Store validated payloads between form-validation and final submission
  const validatedPayloadsRef = useRef<any[] | null>(null);
  const UPI_ID = import.meta.env.VITE_UPI_ID || "CHANGE_ME@upi";

  // Fetch ALL registration counts on mount
  useEffect(() => {
    const fetchAllCounts = async (isBackground = false) => {
      if (!isBackground) setFetchingCounts(true);
      try {
        const { data, error } = await supabase
          .from("registrations")
          .select("event_id, college_name, created_at")
          .eq("payment_status", "verified");

        if (error) {
          console.error("Error fetching all registrations:", error);
        } else if (data) {
          const counts: Record<number, number> = {};
          data.forEach((r) => {
            counts[r.event_id] = (counts[r.event_id] || 0) + 1;
          });
          setAllEventCounts(counts);

          // Extract unique custom colleges (ignoring legacy entries before the cutoff)
          const DROPDOWN_CUTOFF_DATE = new Date("2026-02-28T12:30:00+05:30").getTime();
          const uniqueCollegesMap = new Map<string, string>(); // normalized -> original
          data.forEach(r => {
            const createdAtTime = new Date(r.created_at).getTime();
            if (createdAtTime < DROPDOWN_CUTOFF_DATE) return; // Skip legacy test data for dropdown

            const cName = (r.college_name || "").trim();
            if (cName && cName.toLowerCase() !== "smit") {
              const normalized = normalizeCollegeName(cName);
              // Keep the first original casing we see
              if (!uniqueCollegesMap.has(normalized)) {
                uniqueCollegesMap.set(normalized, cName);
              }
            }
          });

          const existingNormalized = new Set(ALL_COLLEGE_NAMES.map(normalizeCollegeName));
          const newCustomColleges = Array.from(uniqueCollegesMap.entries())
            .filter(([norm, _]) => !existingNormalized.has(norm))
            .map(([_, orig]) => orig);

          setCustomColleges(newCustomColleges);
        }

      } finally {
        if (!isBackground) setFetchingCounts(false);
      }
    };

    // Initial fetch (shows loading skeleton)
    fetchAllCounts(false);

    // Auto-refresh every 30 seconds (silent background update)
    const intervalId = setInterval(() => fetchAllCounts(true), 30_000);
    return () => clearInterval(intervalId);
  }, []);

  // ── Fetch per-college-per-event counts when college name changes ──
  useEffect(() => {
    const effectiveCollege = isSmit ? "SMIT" : collegeName.trim();
    if (!effectiveCollege) {
      setCollegeEventCounts({});
      return;
    }

    let cancelled = false;
    const fetchCollegeCounts = async () => {
      const { data, error } = await supabase
        .from("registrations")
        .select("event_id")
        .ilike("college_name", `%${effectiveCollege}%`)
        .eq("payment_status", "verified");

      if (cancelled) return;
      if (error) {
        console.error("Error fetching college counts:", error);
        return;
      }

      const counts: Record<number, number> = {};
      (data || []).forEach((r) => {
        counts[r.event_id] = (counts[r.event_id] || 0) + 1;
      });
      setCollegeEventCounts(counts);
    };

    // Small debounce so we don't spam Supabase while typing an "Other" college name
    const timer = setTimeout(fetchCollegeCounts, 300);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [collegeName, isSmit]);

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
      // Strict regex: local@domain.tld — TLD must be 2-6 alpha chars only
      const emailRegex = /^[^\s@]+@[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,6}$/;
      const phoneRegex = /^\d{10}$/;
      let newErrors: { email?: string; phone?: string } = {};
      let hasError = false;

      // Disposable / obviously fake domain blocklist
      const BLOCKED_DOMAINS = new Set([
        "mailinator.com", "guerrillamail.com", "guerrillamail.net", "guerrillamail.org",
        "trashmail.com", "trashmail.net", "trashmail.me", "tempmail.com", "temp-mail.org",
        "throwam.com", "dispostable.com", "yopmail.com", "sharklasers.com", "guerrillamailblock.com",
        "grr.la", "guerrillamail.info", "spam4.me", "fakeinbox.com", "mailnull.com",
        "spamgourmet.com", "spamgourmet.net", "spamgourmet.org", "e4ward.com",
        "meltmail.com", "incognitomail.com", "mailexpire.com", "filzmail.com",
        "throwam.com", "deadaddress.com", "spamex.com", "getairmail.com",
        "filzmail.de", "abcd.com", "test.com", "example.com", "foo.com", "bar.com",
        "asdf.com", "qwer.com", "zxcv.com", "abc.com", "xyz.com", "aaaa.com",
        "fake.com", "noemail.com", "noreply.com", "notreal.com", "domain.com",
        "email.com", "nomail.com", "invalid.com", "nowhere.com",
      ]);

      const emailDomain = leaderEmail.split("@")[1]?.toLowerCase() || "";
      const isBlockedDomain = BLOCKED_DOMAINS.has(emailDomain);

      if (!isSmit) {
        if (!leaderName.trim()) {
          alert("Please enter your full name.");
          hasError = true;
        }
        if (!emailRegex.test(leaderEmail) || isBlockedDomain) {
          newErrors.email = isBlockedDomain
            ? "Please use a real email address. Disposable or fake domains are not allowed."
            : "Please enter a valid email address.";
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
        .in("event_id", selectedEventIds)
        .eq("payment_status", "verified");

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


      // Double check if any selected event is full using live counts
      for (const [id, { event }] of selectedEvents.entries()) {
        const currentCount = liveCounts[id] || 0;
        let isEventFull = (event as any).isFull === 1;
        if (!isEventFull && event.maxParticipants) {
          isEventFull = currentCount >= event.maxParticipants;
        }

        if (isEventFull) {
          alert(`Slots just filled up for "${event.name}". Please deselect it and try again.`);
          // Sync local state with fresh counts so UI updates immediately
          setAllEventCounts((prev) => ({ ...prev, ...liveCounts }));
          return;
        }
        // For Mr & Ms Kaalrav, gender selection is required for DB tracking
        if (id === 21 && !leaderGender) {
          alert("Please select your gender for Mr & Ms Kaalrav.");
          return;
        }
      }


      // ── College validation ──
      if (!isSmit && !collegeName.trim()) {
        setCollegeError("Please select or enter your college name.");
        return;
      }

      // ── Per-college per-event limit check ──
      if (!isSmit) {
        const selectedCollegeName = collegeName.trim();
        const { data: collegeRegs, error: collegeRegsError } = await supabase
          .from("registrations")
          .select("event_id, event_name")
          .ilike("college_name", `%${selectedCollegeName}%`)
          .in("event_id", Array.from(selectedEvents.keys()))
          .eq("payment_status", "verified");

        if (collegeRegsError) {
          console.error("Error checking college limits:", collegeRegsError);
          alert("Could not verify college slot availability. Please try again.");
          return;
        }

        // Count registrations per event for this college
        const collegeEventCounts: Record<number, number> = {};
        (collegeRegs || []).forEach((r) => {
          collegeEventCounts[r.event_id] = (collegeEventCounts[r.event_id] || 0) + 1;
        });

        // Check each selected event against the college limit
        for (const [id, { event }] of selectedEvents.entries()) {
          const limit = getCollegeEventLimit(selectedCollegeName, event.name);
          const currentCollegeCount = collegeEventCounts[id] || 0;

          if (currentCollegeCount >= limit) {
            setCollegeLimitError(
              `Your college "${selectedCollegeName}" has reached the maximum of ${limit} team(s) for "${event.name}". Please deselect this event.`
            );
            return;
          }
        }
        setCollegeLimitError("");
      }

      // Check for duplicate registrations
      const { data: existingRegistrations, error: checkError } = await supabase
        .from("registrations")
        .select("event_name")
        .eq("leader_email", leaderEmail)
        .in("event_id", Array.from(selectedEvents.keys()))
        .neq("payment_status", "rejected");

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

      // ── Build payloads (without payment fields — those are added at final submit) ──
      const payloads = Array.from(selectedEvents.values()).map(
        ({ event, members }) => ({
          leader_name: leaderName,
          leader_email: leaderEmail,
          leader_phone: leaderPhone,
          college_name: isSmit ? "SMIT" : collegeName,
          event_id: event.id,
          event_name: event.name,
          team_members: members,
          total_fees: event.price || 0,
          is_male: event.id === 21 ? leaderGender === "male" : false,
          is_female: event.id === 21 ? leaderGender === "female" : false,
        }),
      );

      // ── FREE EVENTS: Skip payment step entirely ──
      if (totalPrice === 0) {
        setLoading(true);
        const freePayloads = payloads.map((p) => ({
          ...p,
          payment_status: "verified",
          utr_number: null,
        }));

        const { error } = await supabase.from("registrations").insert(freePayloads);

        if (error) {
          alert("Registration failed");
        } else {
          setLoading(false);
          setAllEventCounts((prev) => {
            const newCounts = { ...prev };
            selectedEvents.forEach((_, eventId) => {
              newCounts[eventId] = (newCounts[eventId] || 0) + 1;
            });
            return newCounts;
          });

          setShowSuccessModal(true);
          setLeaderGender("");
          setLeaderName("");
          setLeaderEmail("");
          setLeaderPhone("");
          if (!isSmit && isOtherCollege && collegeName.trim()) {
            setCustomColleges((prev) => Array.from(new Set([...prev, collegeName.trim()])));
          }
          setCollegeName("");
          setCollegeSearch("");
          setIsOtherCollege(false);
          setCollegeLimitError("");
          setSelectedEvents(new Map());
          setErrors({});
        }
        return;
      }

      // ── PAID EVENTS: Show QR payment step ──
      validatedPayloadsRef.current = payloads;
      setUtrNumber("");
      setUtrError("");
      setShowPaymentStep(true);

    } finally {
      // ── Release submission lock ──
      isSubmittingRef.current = false;
    }
  };

  // ── FINAL SUBMIT: Called after user enters UTR ────────────────────
  const handleFinalSubmit = async () => {
    // Validate UTR
    const trimmedUtr = utrNumber.trim();
    if (!trimmedUtr) {
      setUtrError("Please enter your UTR/transaction reference number.");
      return;
    }
    if (trimmedUtr.length < 10) {
      setUtrError("UTR number should be at least 10 characters.");
      return;
    }

    setPaymentSubmitting(true);
    setUtrError("");

    try {
      // Check for duplicate UTR
      const { data: existingUtr, error: utrCheckError } = await supabase
        .from("registrations")
        .select("id")
        .eq("utr_number", trimmedUtr)
        .limit(1);

      if (utrCheckError) {
        console.error("Error checking UTR:", utrCheckError);
        setUtrError("Could not verify UTR. Please try again.");
        return;
      }

      if (existingUtr && existingUtr.length > 0) {
        setUtrError("This UTR number has already been used. Please enter a different one.");
        return;
      }

      // Insert with payment fields
      const payloads = (validatedPayloadsRef.current || []).map((p) => ({
        ...p,
        payment_status: "pending",
        utr_number: trimmedUtr,
      }));

      const { error } = await supabase.from("registrations").insert(payloads);

      if (error) {
        alert("Registration failed");
        return;
      }

      // Success — update UI
      setAllEventCounts((prev) => {
        const newCounts = { ...prev };
        selectedEvents.forEach((_, eventId) => {
          newCounts[eventId] = (newCounts[eventId] || 0) + 1;
        });
        return newCounts;
      });

      setShowPaymentStep(false);
      setShowSuccessModal(true);
      setLeaderGender("");
      setLeaderName("");
      setLeaderEmail("");
      setLeaderPhone("");
      if (!isSmit && isOtherCollege && collegeName.trim()) {
        setCustomColleges((prev) => Array.from(new Set([...prev, collegeName.trim()])));
      }
      setCollegeName("");
      setCollegeSearch("");
      setIsOtherCollege(false);
      setCollegeLimitError("");
      setCollegeEventCounts({});
      setSelectedEvents(new Map());
      setErrors({});
      setUtrNumber("");
      validatedPayloadsRef.current = null;

    } finally {
      setPaymentSubmitting(false);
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
          loading="lazy"
        />
        <img
          src="https://ik.imagekit.io/aursh/assets/images/CornerAsset.webp"
          className="absolute size-80 rotate-270 top-0 right-0 pointer-events-none opacity-50"
          alt="decoration"
          loading="lazy"
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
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
        loading="lazy"
      />
      <img
        src="https://ik.imagekit.io/aursh/assets/images/CornerAsset.webp"
        className="absolute size-80 rotate-270 top-0 right-0 pointer-events-none opacity-50"
        loading="lazy"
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
          <div className="relative">
            <input
              ref={emailRef}
              type="email"
              value={leaderEmail}
              onChange={(e) => {
                setLeaderEmail(e.target.value);
                setEmailValid(null); // reset validation state on change
                if (errors.email) setErrors(prev => ({ ...prev, email: undefined }));
              }}
              onBlur={async () => {
                const email = leaderEmail.trim();
                if (!email) return;
                // Strict regex check first
                const strictRegex = /^[^\s@]+@[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,6}$/;
                const BLOCKED = new Set(["mailinator.com", "guerrillamail.com", "guerrillamail.net", "trashmail.com", "tempmail.com", "temp-mail.org", "yopmail.com", "fakeinbox.com", "abcd.com", "test.com", "example.com", "foo.com", "bar.com", "asdf.com", "abc.com", "xyz.com", "fake.com", "noemail.com", "notreal.com", "domain.com", "nomail.com", "invalid.com", "nowhere.com"]);
                const domain = email.split("@")[1]?.toLowerCase() || "";
                if (!strictRegex.test(email) || BLOCKED.has(domain)) {
                  setEmailValid(false);
                  setErrors(prev => ({ ...prev, email: BLOCKED.has(domain) ? "Please use a real email address. Fake or disposable domains are not allowed." : "Please enter a valid email address." }));
                  return;
                }
                setEmailValidating(true);
                setEmailValid(null);
                try {
                  // Use disify.com — free, no API key, CORS-friendly
                  const res = await fetch(`https://disify.com/api/email/${encodeURIComponent(email)}`);
                  if (res.ok) {
                    const data = await res.json();
                    // data.disposable = true means it's a throwaway address
                    // data.format = true means valid format
                    if (data.disposable) {
                      setEmailValid(false);
                      setErrors(prev => ({ ...prev, email: "Disposable email addresses are not allowed. Please use your real email." }));
                    } else if (!data.format) {
                      setEmailValid(false);
                      setErrors(prev => ({ ...prev, email: "Please enter a valid email address." }));
                    } else {
                      setEmailValid(true);
                      setErrors(prev => ({ ...prev, email: undefined }));
                    }
                  } else {
                    // API failed — fall back to regex only, treat as valid
                    setEmailValid(true);
                  }
                } catch {
                  // Network error — fall back to regex, treat as valid
                  setEmailValid(true);
                } finally {
                  setEmailValidating(false);
                }
              }}
              className={`border w-full h-12 rounded-lg px-5 pr-12 bg-transparent outline-none transition-all ${errors.email
                ? "!border-red-500 !shadow-[0_0_15px_rgba(255,0,0,0.7)]"
                : emailValid === true
                  ? "!border-green-500"
                  : ""
                }`}
              required={!isSmit}
            />
            {/* Inline status icon */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              {emailValidating && (
                <svg className="w-5 h-5 animate-spin text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
              )}
              {!emailValidating && emailValid === true && (
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              )}
              {!emailValidating && emailValid === false && (
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </div>
          </div>
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>
        <div className="mb-4">
          <p className="mb-1">WhatsApp Number <span className="text-red-500">*</span></p>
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
                <div className="relative" ref={collegeDropdownRef}>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                    <input
                      value={isOtherCollege ? "Other College (Not Listed)" : collegeSearch}
                      onChange={(e) => {
                        if (isOtherCollege) {
                          setIsOtherCollege(false);
                          setCollegeName("");
                        }
                        setCollegeSearch(e.target.value);
                        setShowCollegeDropdown(true);
                        setCollegeError("");
                      }}
                      onFocus={() => { if (!isOtherCollege) setShowCollegeDropdown(true); }}
                      placeholder="Search for your college..."
                      className={`border w-full h-12 rounded-lg pl-10 pr-10 bg-transparent outline-none transition-all ${collegeError ? "!border-red-500 !shadow-[0_0_15px_rgba(255,0,0,0.7)]" : ""
                        } ${isOtherCollege ? "text-purple-300" : ""}`}
                      required
                      autoComplete="off"
                    />
                    <ChevronDown
                      className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 transition-transform ${showCollegeDropdown ? "rotate-180" : ""
                        }`}
                    />
                  </div>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {showCollegeDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="absolute z-50 w-full mt-1 max-h-52 overflow-y-auto bg-[#1a1a1a] border border-gray-700 rounded-lg shadow-xl"
                      >
                        {filteredColleges.map((name) => (
                          <button
                            key={name}
                            type="button"
                            onClick={() => {
                              setCollegeName(name);
                              setCollegeSearch(name);
                              setIsOtherCollege(false);
                              setShowCollegeDropdown(false);
                              setCollegeError("");
                            }}
                            className={`w-full text-left px-4 py-2.5 text-sm hover:bg-purple-500/20 transition-colors ${collegeName === name ? "bg-purple-500/10 text-purple-300" : "text-gray-300"
                              }`}
                          >
                            {name}
                          </button>
                        ))}

                        {/* Other College option */}
                        <button
                          type="button"
                          onClick={() => {
                            setIsOtherCollege(true);
                            setCollegeName("");
                            setCollegeSearch("");
                            setShowCollegeDropdown(false);
                            setCollegeError("");
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm border-t border-gray-700 text-amber-300 hover:bg-amber-500/10 transition-colors font-medium"
                        >
                          ✏️ Other College (Not Listed)
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                {collegeError && <p className="text-red-500 text-sm mt-1">{collegeError}</p>}

                {/* Other College text input */}
                <AnimatePresence>
                  {isOtherCollege && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3">
                        <p className="mb-1 text-sm text-amber-300">Write the full name of your college <span className="text-red-500">*</span></p>
                        <input
                          value={collegeName}
                          onChange={(e) => {
                            setCollegeName(e.target.value);
                            if (collegeError) setCollegeError("");
                          }}
                          placeholder="e.g. Delhi University"
                          className="border border-amber-500/30 w-full h-12 rounded-lg px-5 bg-transparent text-amber-100 placeholder-amber-500/40"
                          required
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Event Grid - Visible to ALL */}
        {collegeLimitError && (
          <div className="mb-4 px-4 py-3 rounded-lg border border-red-500/30 bg-red-500/10">
            <p className="text-sm text-red-300 font-medium">⚠️ {collegeLimitError}</p>
          </div>
        )}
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
                    isEventFull = currentCount >= item.maxParticipants;
                  }

                  const remainingSlots = !isSmit
                    ? (item.slotDisplay
                      ? item.slotDisplay
                      : item.maxParticipants
                        ? Math.max(0, item.maxParticipants - currentCount)
                        : "∞")
                    : null;

                  // ── College-specific slot info ──
                  let customStats: React.ReactNode = undefined;
                  const effectiveCollege = isSmit ? "" : collegeName.trim();
                  if (effectiveCollege && !isEventFull) {
                    const collegeCount = collegeEventCounts[item.id] || 0;
                    const collegeLimit = getCollegeEventLimit(effectiveCollege, item.name);
                    if (collegeLimit !== Infinity) {
                      const collegeRemaining = Math.max(0, collegeLimit - collegeCount);
                      const isCollegeFull = collegeRemaining === 0;
                      customStats = (
                        <div className="flex flex-col gap-0.5 text-xs">
                          {typeof remainingSlots === "number" && (
                            <span className={remainingSlots <= 3 ? "text-orange-400" : "text-green-400"}>
                              {remainingSlots} global slots
                            </span>
                          )}
                          <span className={isCollegeFull ? "text-red-400 font-bold" : "text-cyan-400"}>
                            {isCollegeFull ? "College slots full" : `${collegeRemaining}/${collegeLimit} college slots`}
                          </span>
                        </div>
                      );
                    }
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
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
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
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
                          ? Math.max(0, event.maxParticipants - currentCount)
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
                          {eventId === 21 && (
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

        {/* Accommodation Section */}
        {!isSmit && (
          <div className="mt-8 border border-purple-500/20 bg-gradient-to-r from-purple-500/5 to-transparent rounded-xl p-5">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center w-6 h-6 shrink-0">
                <input
                  type="checkbox"
                  checked={needsAccommodation}
                  onChange={(e) => setNeedsAccommodation(e.target.checked)}
                  className="peer appearance-none w-6 h-6 border-2 border-purple-500/50 rounded bg-transparent checked:bg-purple-600 checked:border-purple-600 transition-all cursor-pointer"
                />
                <Check className="absolute w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" />
              </div>
              <span className="text-white font-medium select-none group-hover:text-purple-200 transition-colors">
                Do you want accommodation?
              </span>
            </label>

            <AnimatePresence>
              {needsAccommodation && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 bg-black/40 border border-purple-500/30 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-sm text-gray-300">
                      Please fill out the accommodation form to secure your stay during Kaalrav'26.
                    </p>
                    <a
                      href="https://forms.gle/iPPNYwntZn2a1cDE8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold rounded-lg transition-colors shadow-[0_0_15px_rgba(147,51,234,0.3)] hover:shadow-[0_0_20px_rgba(147,51,234,0.5)] flex items-center justify-center gap-2"
                    >
                      <span>Fill Form</span>
                      <span className="text-lg leading-none">↗</span>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Terms & Conditions Notice */}
        {!isSmit && (
          <p className="mt-8 text-center text-sm md:text-base text-gray-200 leading-relaxed font-medium">
            Please read the{" "}
            <a
              href="https://ik.imagekit.io/aursh/assets/rulebook/KAALRAV%202026%20RULEBOOK_20260302_130303_0000_compressed%20(1).pdf"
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
        {!isSmit && (
          <div className="mt-8 mb-6 border border-amber-500/20 bg-gradient-to-r from-amber-500/5 to-transparent rounded-xl p-5">
            <label className="flex items-start gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center w-6 h-6 shrink-0 mt-0.5">
                <input
                  type="checkbox"
                  checked={hasUploadedBonafide}
                  onChange={(e) => setHasUploadedBonafide(e.target.checked)}
                  required
                  className="peer appearance-none w-6 h-6 border-2 border-amber-500/50 rounded bg-transparent checked:bg-amber-600 checked:border-amber-600 transition-all cursor-pointer"
                />
                <Check className="absolute w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" />
              </div>
              <div className="flex-1">
                <span className="text-gray-200 text-sm md:text-base font-medium select-none group-hover:text-amber-100 transition-colors block mb-3">
                  Upload a signed bonafide certificate from your institution in the given format to confirm your slot <span className="text-red-500">*</span>
                </span>
                <div className="flex flex-col sm:flex-row gap-3 text-sm">
                  <a
                    href="https://drive.google.com/file/d/1wBGit6zu1KEmyfpf-VZIybLNyrGK3TKn/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg text-gray-300 transition-colors w-fit flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    📄 Format Link
                  </a>
                  <a
                    href="https://drive.google.com/drive/folders/1btk3cRECwqzNoxGKh1edcDZGseL_NKy1?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg text-amber-300 transition-colors w-fit flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    ⬆️ Upload Here
                  </a>
                </div>
              </div>
            </label>
          </div>
        )}

        <div className="mt-6 h-14 relative">
          <AnimatePresence mode="wait">
            {!isSmit && (
              <motion.div
                key="register-btn"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.15 }}
              >
                <button
                  type="submit"
                  disabled={loading || selectedEvents.size === 0 || !hasUploadedBonafide}
                  className={`w-full py-3 rounded-lg text-white font-semibold shadow-lg transition-shadow outline-none ${loading || selectedEvents.size === 0 || !hasUploadedBonafide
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
                Payment via <span className="font-semibold text-amber-300">UPI QR code</span> will be shown after form submission.
              </p>
            </div>
            <div className="flex items-start gap-3 px-4 py-3 rounded-lg border border-blue-500/20 bg-blue-500/5">
              <span className="text-blue-400 text-lg leading-none mt-0.5">✉️</span>
              <p className="text-sm text-blue-200/90 leading-relaxed">
                Your registration will be <span className="font-semibold text-blue-300">confirmed after payment verification</span>.
              </p>
            </div>
          </div>
        )}

        {/* Admin Contact Info */}
        <div className="mt-8 mb-4 border border-purple-500/20 bg-gradient-to-r from-purple-500/10 via-purple-500/5 to-purple-500/10 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
              <span className="text-lg">📞</span>
            </div>
            <div>
              <p className="text-white font-medium text-sm">Need Help?</p>
              <p className="text-gray-400 text-xs">Contact our admins for registration related queries</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
            <a href="tel:+916387636285" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-black/40 border border-purple-500/20 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all group whitespace-nowrap">
              <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-purple-400 group-hover:shadow-[0_0_8px_rgba(168,85,247,0.8)]"></span>
              <span className="text-sm font-medium tracking-wide text-purple-200 whitespace-nowrap">+91 63876 36285</span>
            </a>
            <a href="tel:+919093480091" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-black/40 border border-purple-500/20 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all group whitespace-nowrap">
              <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-purple-400 group-hover:shadow-[0_0_8px_rgba(168,85,247,0.8)]"></span>
              <span className="text-sm font-medium tracking-wide text-purple-200 whitespace-nowrap">+91 90934 80091</span>
            </a>
          </div>
        </div>
      </form>

      {/* Payment QR Step Overlay — portaled to body to escape z-10 stacking context */}
      {createPortal(
        <AnimatePresence>
          {showPaymentStep && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
              />

              {/* Payment Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-[#141414] border border-gray-700/50 p-5 sm:p-8 rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.5)] max-w-sm sm:max-w-md w-full z-10 max-h-[90vh] overflow-y-auto"
              >
                {/* Top accent */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500" />

                <h3 className="text-lg sm:text-xl font-bold text-white mb-1 text-center mt-2">
                  Complete Payment
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm text-center mb-5">
                  Scan the QR code to pay <span className="font-bold text-amber-300">₹{totalPrice}</span> via UPI
                </p>

                {/* QR Code */}
                <div className="flex justify-center mb-4">
                  <div className="bg-white p-3 sm:p-4 rounded-xl shadow-lg">
                    <QRCodeSVG
                      value={`upi://pay?pa=${UPI_ID}&pn=Kaalrav2026&am=${totalPrice}&cu=INR&tn=Kaalrav26-Registration`}
                      size={160}
                      level="H"
                    />
                  </div>
                </div>

                <p className="text-center text-gray-500 text-[11px] mb-5">UPI ID: <span className="text-gray-300 font-mono">{UPI_ID}</span></p>

                {/* UTR Input */}
                <div className="mb-3">
                  <label className="block text-xs sm:text-sm text-gray-300 mb-1.5">
                    UTR / Transaction Reference Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={utrNumber}
                    onChange={(e) => {
                      setUtrNumber(e.target.value);
                      if (utrError) setUtrError("");
                    }}
                    placeholder="Enter 12-digit UTR number"
                    className={`w-full h-11 px-4 bg-[#0a0a0a] border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors font-mono tracking-wider text-sm ${utrError ? "border-red-500 shadow-[0_0_15px_rgba(255,0,0,0.3)]" : "border-gray-700 focus:border-amber-500"
                      }`}
                  />
                  {utrError && <p className="text-red-400 text-xs mt-1.5">{utrError}</p>}
                </div>

                <div className="flex items-start gap-2 mb-5 px-1">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                  <p className="text-[11px] text-gray-500 leading-relaxed">
                    Enter the UTR number from your UPI app's transaction details after payment.
                  </p>
                </div>

                <div className="flex flex-col items-center gap-1 mb-5 border-t border-gray-800 pt-4">
                  <p className="text-xs text-gray-400">Facing issues with payment?</p>
                  <p className="text-xs text-amber-300 font-medium tracking-wide">
                    Admin Contacts:
                    <a href="tel:+916387636285" className="hover:text-amber-200 transition-colors ml-1">+91 63876 36285</a> |
                    <a href="tel:+919093480091" className="hover:text-amber-200 transition-colors ml-1">+91 90934 80091</a>
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowPaymentStep(false);
                      validatedPayloadsRef.current = null;
                    }}
                    className="flex-1 py-2.5 border border-gray-700 text-gray-300 rounded-xl hover:bg-white/5 transition-colors font-medium text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleFinalSubmit}
                    disabled={paymentSubmitting}
                    className={`flex-1 py-2.5 rounded-xl text-white font-semibold transition-all shadow-lg text-sm ${paymentSubmitting
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 hover:shadow-amber-500/25"
                      }`}
                  >
                    {paymentSubmitting ? "Submitting..." : "Submit Registration"}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Success Modal — portaled */}
      {createPortal(
        <AnimatePresence>
          {showSuccessModal && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={() => setShowSuccessModal(false)}
              />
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
                  Registration Received!
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Your registration will be confirmed once the admin verifies and accepts your payment. A <span className="font-semibold text-blue-300">confirmation email</span> will be sent to you thereafter.
                </p>
                <div className="flex items-center justify-center gap-2 mb-6 px-4 py-3 rounded-lg border border-purple-500/20 bg-purple-500/5">
                  <span className="text-lg">📞</span>
                  <p className="text-sm text-gray-300">
                    Admin Contact 1: <a href="tel:+91 63876 36285" className="font-semibold text-purple-300 hover:text-purple-200 transition-colors">+91 63876 36285</a>
                    Admin Contact 2: <a href="tel:+91 90934 80091" className="font-semibold text-purple-300 hover:text-purple-200 transition-colors">+91 90934 80091</a>
                  </p>
                </div>
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-blue-500/25"
                >
                  Close
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Already Registered Modal — portaled */}
      {createPortal(
        <AnimatePresence>
          {showErrorModal && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={() => setShowErrorModal(false)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-[#1a1a1a] border border-amber-500/50 p-8 rounded-2xl shadow-2xl max-w-md w-full text-center z-10 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500" />
                <div className="mx-auto w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mb-6">
                  <AlertCircle className="text-amber-500 w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  You have already registered!
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  You are already registered for: <br />
                  <span className="text-amber-400 font-semibold">{duplicateEventNames}</span>
                </p>
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg px-4 py-3 mb-6">
                  <p className="text-amber-200 text-sm leading-relaxed">
                    ⚠️ Make sure you have uploaded your <span className="font-semibold">bonafide</span> before continuing with the payment.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <Link
                    to={`/payment?email=${encodeURIComponent(leaderEmail)}`}
                    onClick={() => setShowErrorModal(false)}
                    className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-amber-500/25 block"
                  >
                    Continue to Payment →
                  </Link>
                  <button
                    onClick={() => setShowErrorModal(false)}
                    className="w-full py-2.5 border border-gray-700 text-gray-400 rounded-xl hover:bg-white/5 transition-colors font-medium text-sm"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div >
  );
};

export default RegisterPage;

