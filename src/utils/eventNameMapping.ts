import collegesData from "../assets/json/updated_colleges.json";

// ── Event Name Mapping ──────────────────────────────────────────────
// Maps events.json names → updated_colleges.json UPPERCASE keys.
// Some names differ beyond just casing, so we maintain explicit mappings.

const EVENT_NAME_TO_COLLEGE_KEY: Record<string, string> = {
    "Battle of Bands": "BATTLE OF BANDS",
    "Fashion Show": "FASHION SHOW",
    "Trifecta 4.0": "TRIFECTA 4.0",
    "Where is my Passport?": "WHERE IS MY PASSPORT?",
    "Treasure Hunt": "TREASURE HUNT",
    "Western Dance (GROUP)": "WESTERN DANCE (GROUP)",
    "Eastern Dance (GROUP)": "EASTERN DANCE (GROUP)",
    "Western Dance (SOLO)": "WESTERN DANCE (SOLO)",
    "Eastern Dance (SOLO)": "EASTERN DANCE (SOLO)",
    "Rolling Frames": "ROLLING FRAMES",
    "Blockbuster Bonanza": "BLOCKBUSTER BONANZA",
    "Debate": "DEBORATE",
    "Face Painting": "FACE PAINTING",
    "BGMI": "BGMI",
    "Real Cricket": "RC",
    "Western Singing (SOLO)": "WESTERN SINGING (SOLO)",
    "Eastern Singing (SOLO)": "EASTERN SINGING (SOLO)",
    "Rap Battle (SOLO)": "RAP BATTLE",
    "Cosplay": "COSPLAY",
    "Photography (SOLO)": "PHOTOGRAPHY",
    "Spell O Quest": "SPELL-O-QUEST",
    "Mr & Ms Kaalrav": "MR. & MS. KAALRAV",
};

// Default limit for colleges not in the dataset ("Other College")
export const DEFAULT_EXTERNAL_COLLEGE_LIMIT = 1;

export interface CollegeInfo {
    name: string;
    location: string;
    type: string;
    eventTeamLimits: Record<string, number | string>;
}

/**
 * Get all college names from the dataset for the dropdown.
 */
export function getAllCollegeNames(): string[] {
    return (collegesData as any).institutes.map((c: CollegeInfo) => c.name);
}

/**
 * Find a college by name (case-insensitive exact match).
 */
export function findCollege(collegeName: string): CollegeInfo | undefined {
    return (collegesData as any).institutes.find(
        (c: CollegeInfo) => c.name.toLowerCase() === collegeName.toLowerCase()
    );
}

/**
 * Convert an event name from events.json to the key used in updated_colleges.json.
 */
export function getCollegeEventKey(eventName: string): string | undefined {
    return EVENT_NAME_TO_COLLEGE_KEY[eventName];
}

/**
 * Get the per-college limit for a specific event.
 * Returns the numeric limit, Infinity for "UNLIMITED", or the default external limit
 * if the college is not in the dataset.
 */
export function getCollegeEventLimit(
    collegeName: string,
    eventName: string
): number {
    const college = findCollege(collegeName);

    if (!college) {
        // College not in the dataset → use default external limit
        return DEFAULT_EXTERNAL_COLLEGE_LIMIT;
    }

    const key = getCollegeEventKey(eventName);
    if (!key) {
        // Event not found in mapping → no limit enforced
        return Infinity;
    }

    const limit = college.eventTeamLimits[key];

    if (limit === "UNLIMITED") return Infinity;
    if (typeof limit === "number") return limit;

    // Fallback: no limit defined for this event
    return Infinity;
}
