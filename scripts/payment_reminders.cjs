const fs = require('fs');
const readline = require('readline');
const path = require('path');
// ==========================================
// CONFIGURATION
// ==========================================
// Replace with your live React app URL before running in production!
const APP_URL = "https://kaalrav.in/";

// Your Supabase Credentials (from .env)
const SUPABASE_URL = "https://cxggrcheklkoesqzzhhj.supabase.co";
const SUPABASE_KEY = "sb_publishable_ENgcMZV_n_fCYPjxwggM3Q_vRDpxX_H";

// Check if running in live mode
const isLive = process.argv.includes('--live');

console.log(`\n================================`);
console.log(`🤖 Kaalrav'26 Payment Reminders`);
console.log(`Mode: ${isLive ? '🔴 LIVE (Supabase)' : '🟡 DUMMY DATA (Test)'}`);
console.log(`App URL: ${APP_URL}`);
console.log(`================================\n`);

// ==========================================
// DUMMY DATA (for safe testing)
// ==========================================
const dummyData = [
    {
        leader_name: "Test User 1",
        leader_email: "test1@example.com",
        leader_phone: "   +91 98765-43210  ", // Messy phone
        event_name: "Solo Dance",
        total_fees: 200,
        payment_status: "pending"
    },
    {
        leader_name: "Test User 1", // Same user, different event
        leader_email: "test1@example.com",
        leader_phone: "9876543210",
        event_name: "Group Dance",
        total_fees: 500,
        payment_status: "pending"
    },
    {
        leader_name: "Jane Doe",
        leader_email: "jane.doe@college.edu",
        leader_phone: "8123456789",
        event_name: "Hackathon",
        total_fees: 300,
        payment_status: "pending"
    },
    {
        leader_name: "Already Paid User",
        leader_email: "paid@test.com",
        leader_phone: "1111111111",
        event_name: "Singing",
        total_fees: 150,
        payment_status: "verified" // Shouldn't be fetched if live, but safe against dummy
    }
];

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Sanitize phone number for WhatsApp API
function sanitizePhone(phone) {
    if (!phone) return "";
    // Coerce to string to handle numeric values from the database
    const phoneStr = String(phone);
    // Strip everything except digits
    let cleaned = phoneStr.replace(/\D/g, '');

    // If it's a standard 10 digit Indian number, prefix '91'
    if (cleaned.length === 10) {
        cleaned = `91${cleaned}`;
    }

    return cleaned;
}

// Strictly encode URL to prevent WhatsApp truncation at special characters
function strictURIEncode(str) {
    return encodeURIComponent(str).replace(/[!'()*]/g, function (c) {
        return '%' + c.charCodeAt(0).toString(16).toUpperCase();
    });
}

// Fetch data from Supabase REST API securely
async function fetchPendingRegistrations() {
    try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/new_registrations_?payment_status=eq.pending&select=*`, {
            method: 'GET',
            headers: {
                'apikey': SUPABASE_KEY,
                'Authorization': `Bearer ${SUPABASE_KEY}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`Supabase API responded with status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("❌ Failed to fetch from Supabase:", error.message);
        process.exit(1);
    }
}

// ==========================================
// MAIN LOGIC
// ==========================================

async function generateReminders() {
    let rawData = [];

    if (isLive) {
        console.log("⏳ Fetching pending registrations from Supabase...\n");
        rawData = await fetchPendingRegistrations();
    } else {
        console.log("ℹ️ Using dummy data. To use live db, run: node payment_reminders.cjs --live\n");
        rawData = dummyData.filter(r => r.payment_status === "pending");
    }

    if (rawData.length === 0) {
        console.log("🎉 Amazing! No pending payments found.");
        return;
    }

    // 1. Group records by leader_phone to avoid spamming
    const grouped = {};

    rawData.forEach(record => {
        // Fallback to name if phone missing (shouldn't happen with our DB constraints)
        const key = sanitizePhone(record.leader_phone) || record.leader_name;

        if (!grouped[key]) {
            grouped[key] = {
                name: record.leader_name,
                email: record.leader_email,
                phoneRaw: record.leader_phone,
                phoneClean: sanitizePhone(record.leader_phone),
                events: [],
                totalDue: 0
            };
        }

        grouped[key].events.push(record.event_name);
        grouped[key].totalDue += record.total_fees;
    });

    const uniqueUsersCount = Object.keys(grouped).length;
    console.log(`Found ${rawData.length} pending registration(s) across ${uniqueUsersCount} unique user(s).\n`);

    // 2. Generate Links & CSV rows
    const csvRows = [
        "Name,Phone,Events,Total Due,WhatsApp Link,Direct Payment Link"
    ];

    let counter = 1;
    for (const [key, user] of Object.entries(grouped)) {

        const eventNames = user.events.join(", ");
        const paymentPortalUrl = `${APP_URL}/payment?email=${encodeURIComponent(user.email)}`;

        // Construct the WhatsApp Message
        const message = `Hello ${user.name},\n\nWe noticed you've registered for ${user.events.length > 1 ? 'events' : 'an event'} (*${eventNames}*) at *Kaalrav'26*, but your payment is currently pending.\n\nTo complete your registration, please clear the due amount of ₹${user.totalDue} using your custom payment link below:\n\n ${paymentPortalUrl}\n\nSlots for each event are limited. So confirm your seat by making the payment 27th February 2026 (12:00 AM).If you have already paid, please click the link to submit your UTR/Transaction Number so we can verify your ticket.\n\nThank you!\nTeam Kaalrav`;

        // Encode specifically for WhatsApp Web API
        const waLink = `https://wa.me/${user.phoneClean}?text=${strictURIEncode(message)}`;

        // Add to CSV
        // Enclose fields in quotes to prevent issues with commas in event names
        csvRows.push(
            `"${user.name}","${user.phoneClean}","${eventNames}",${user.totalDue},"${waLink}","${paymentPortalUrl}"`
        );

        // Print readable output to console
        console.log(`[${counter}/${uniqueUsersCount}] ${user.name} (Due: ₹${user.totalDue})`);
        console.log(`Events: ${eventNames}`);
        console.log(`Phone:  ${user.phoneRaw} -> ${user.phoneClean}`);
        console.log(`Link:   ${waLink}\n`);

        counter++;
    }

    // 3. Save Output
    const outputPath = path.join(__dirname, 'reminders.csv');
    try {
        fs.writeFileSync(outputPath, csvRows.join('\n'));
        console.log(`✅ Success! Generated ${uniqueUsersCount} reminder links.`);
        console.log(`📂 Output saved directly to: ${outputPath}`);
        console.log(`\n💡 To send a message: Hold Ctrl (or Cmd) and click the 'wa.me' links above in your terminal.`);
    } catch (e) {
        console.error("❌ Failed to write CSV file:", e);
    }
}

generateReminders();
