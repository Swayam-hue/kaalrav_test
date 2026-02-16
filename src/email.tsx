import emailjs from "@emailjs/browser";

interface EmailDetails {
    name: string;
    email: string;
    phone: string;
    college: string;
    eventName: string;
    members: string;
    memberCount: number;
}

const sendConfirmationEmail = async (details: EmailDetails) => {
    emailjs.init(import.meta.env.VITE_EMAIL_USER_ID);

    const message = `Dear ${details.name},

Thank you for registering for our cultural event. We are happy to confirm your participation!

Here are your registration details:
Name: ${details.name}
Email: ${details.email}
Phone: ${details.phone}
Event(s): ${details.eventName}
Number of Members: ${details.memberCount}
Registration Status: Confirmed

Please arrive at least 30 minutes before your scheduled time and carry a valid ID card.

If you have any questions, feel free to reply to this email.

We look forward to your participation and wish you all the best!

Regards,
${details.eventName} Team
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
            event_name: details.eventName,
            member_count: details.memberCount,
            members: details.members,
            message: message,
        }
    );
};

export { sendConfirmationEmail };
