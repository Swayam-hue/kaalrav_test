import emailjs from "@emailjs/browser";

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

const sendConfirmationEmail = async (details: EmailDetails) => {
    emailjs.init(import.meta.env.VITE_EMAIL_USER_ID);

    const eventList = details.events
        .map((ev) => {
            const memberInfo =
                ev.memberCount > 0 ? `\n  Team Members: ${ev.members}` : "";
            const genderInfo = ev.gender ? ` | Gender: ${ev.gender === "male" ? "Male" : "Female"}` : "";
            return `• ${ev.eventName} (${ev.memberCount} member${ev.memberCount !== 1 ? "s" : ""})${genderInfo}${memberInfo}`;
        })
        .join("\n");

    const eventNames = details.events.map((ev) => ev.eventName).join(", ");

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

    return emailjs.send(
        import.meta.env.VITE_EMAIL_SERVICE_ID,
        import.meta.env.VITE_EMAIL_TEMPLATE_ID,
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
};

export { sendConfirmationEmail };
