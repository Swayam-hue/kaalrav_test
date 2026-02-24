import emailjs from "@emailjs/browser";

// ─── INIT GUARD ───────────────────────────────────────────────────────
// Initialize EmailJS exactly once at module load time.
// Previously called inside sendConfirmationEmail on every invocation,
// which could cause repeated init calls and waste quota.
emailjs.init((import.meta.env.VITE_EMAIL_USER_ID || "").trim());

// ─── DEDUPLICATION ────────────────────────────────────────────────────
// Prevents the same email from being sent twice within a 30-second window.
// Catches: React StrictMode double-execution, rapid re-renders, double clicks.
const recentlySent = new Map<string, number>(); // fingerprint → timestamp
const DEDUP_COOLDOWN_MS = 30_000; // 30 seconds

function generateFingerprint(email: string, eventNames: string): string {
    // Round timestamp to nearest 30s window so calls within the same
    // window produce the same fingerprint
    const timeWindow = Math.floor(Date.now() / DEDUP_COOLDOWN_MS);
    return `${email}|${eventNames}|${timeWindow}`;
}

function isDuplicate(fingerprint: string): boolean {
    const now = Date.now();
    // Clean up expired entries
    for (const [key, ts] of recentlySent.entries()) {
        if (now - ts > DEDUP_COOLDOWN_MS) recentlySent.delete(key);
    }
    if (recentlySent.has(fingerprint)) {
        console.warn("⚠️ Duplicate email blocked (same registration within 30s)");
        return true;
    }
    return false;
}

// ─── SENDING LOCK ─────────────────────────────────────────────────────
// Module-level boolean prevents concurrent sends.
// Unlike React useState, this is synchronous and immune to batching.
let isSending = false;

// ─── TYPES ────────────────────────────────────────────────────────────
interface EventRegistration {
    eventName: string;
    members: string;
    memberCount: number;
    gender?: "male" | "female";
}

interface EmailDetails {
    name: string;
    email: string;
    phone: string;
    college: string;
    events: EventRegistration[];
}

// ─── SEND FUNCTION ────────────────────────────────────────────────────
const sendConfirmationEmail = async (details: EmailDetails) => {
    // 1. Sending lock — reject if another send is in-flight
    if (isSending) {
        console.warn("⚠️ Email send blocked: already sending");
        return;
    }

    const eventNames = details.events.map((ev) => ev.eventName).join(", ");

    // 2. Deduplication — reject if same email+events sent within window
    const fingerprint = generateFingerprint(details.email, eventNames);
    if (isDuplicate(fingerprint)) return;

    // 3. Acquire lock
    isSending = true;
    recentlySent.set(fingerprint, Date.now());

    try {
        const eventList = details.events
            .map((ev) => {
                const memberInfo =
                    ev.memberCount > 0 ? `\n  Team Members: ${ev.members}` : "";
                const genderInfo = ev.gender ? ` | Gender: ${ev.gender === "male" ? "Male" : "Female"}` : "";
                return `• ${ev.eventName} (${ev.memberCount} member${ev.memberCount !== 1 ? "s" : ""})${genderInfo}${memberInfo}`;
            })
            .join("\n");

        // Build per-event HTML rows for the template
        const eventsHtml = details.events
            .map((ev) => {
                const membersText =
                    ev.memberCount > 0 ? ev.members : "Individual participation";
                const genderBadge = ev.gender
                    ? `<br/><span style="font-size:13px; color:#a0a0a0;">Gender: ${ev.gender === "male" ? "Male" : "Female"}</span>`
                    : "";
                return `<tr style="border-bottom:1px solid #333;">
              <td style="padding:12px 15px; color:#ffffff;">${ev.eventName}${genderBadge}</td>
              <td style="padding:12px 15px; text-align:center; color:#c084fc; font-weight:600;">${ev.memberCount}</td>
              <td style="padding:12px 15px; color:#d0d0d0; font-size:13px;">${membersText}</td>
            </tr>`;
            })
            .join("");

        const message = `Dear ${details.name},

Thank you for registering for our cultural event. We are happy to confirm your participation!

Here are your registration details:
Name: ${details.name}
Email: ${details.email}
Phone: ${details.phone}
College: ${details.college}

Events Registered:
${eventList}

Registration Status: Confirmed

Please arrive at least 30 minutes before your scheduled time and carry a valid ID card.

If you have any questions, feel free to reply to this email.

We look forward to your participation and wish you all the best!

Regards,
Kaalrav 2026 Team
Sikkim Manipal Institute of Technology, Kaalrav 2026
Contact: kaalrav2026@gmail.com`;

        const result = await emailjs.send(
            (import.meta.env.VITE_EMAIL_SERVICE_ID || "").trim(),
            (import.meta.env.VITE_EMAIL_TEMPLATE_ID || "").trim(),
            {
                to_email: details.email,
                to_name: details.name,
                subject: "Registration Confirmed – Cultural Event 🎉",
                phone: details.phone,
                college: details.college,
                event_name: eventNames,
                event_count: details.events.length,
                events_html: eventsHtml,
                message: message,
            }
        );

        console.log("✅ Confirmation email sent successfully");
        return result;
    } catch (err) {
        // Remove fingerprint on failure so the user can retry
        recentlySent.delete(fingerprint);
        throw err; // Re-throw so caller can handle
    } finally {
        // 4. Release lock regardless of success/failure
        isSending = false;
    }
};

export { sendConfirmationEmail };
