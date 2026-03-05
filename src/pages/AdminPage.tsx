import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { sendConfirmationEmail } from "../email";
import { Search, ShieldCheck, ShieldX, LogOut, RefreshCw, Pencil, Check, X, Download } from "lucide-react";

interface Registration {
    id: number;
    leader_name: string;
    leader_email: string;
    leader_phone: string;
    event_name: string;
    total_fees: number;
    utr_number: string | null;
    payment_status: string | null;
    created_at: string;
    college_name: string;
    team_members: { name: string; phone: string }[] | null;
    is_male: boolean;
    is_female: boolean;
    verified_at: string | null;
}

type FilterStatus = "all" | "pending" | "verified" | "rejected";

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "";

const AdminPage = () => {
    // ─── Auth State ────────────────────────────────────────────────
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passwordInput, setPasswordInput] = useState("");
    const [authError, setAuthError] = useState("");

    // ─── Dashboard State ──────────────────────────────────────────
    const [registrations, setRegistrations] = useState<Registration[]>([]);
    const [loading, setLoading] = useState(false);
    const [filter, setFilter] = useState<FilterStatus>("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [updatingId, setUpdatingId] = useState<number | null>(null);
    const [editingUtrId, setEditingUtrId] = useState<number | null>(null);
    const [editingUtrValue, setEditingUtrValue] = useState("");

    // Check sessionStorage on mount
    useEffect(() => {
        const storedAuth = sessionStorage.getItem("kaalrav_admin_auth");
        if (storedAuth === "true") {
            setIsAuthenticated(true);
        }
    }, []);

    // Fetch registrations
    const fetchRegistrations = useCallback(async () => {
        setLoading(true);
        try {
            const { data, error } = await supabase
                .from("registrations")
                .select("id, leader_name, leader_email, leader_phone, event_name, total_fees, utr_number, payment_status, created_at, college_name, team_members, is_male, is_female, verified_at")
                .order("created_at", { ascending: false });

            if (error) {
                console.error("Error fetching registrations:", error);
            } else {
                setRegistrations(data || []);
            }
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (isAuthenticated) {
            fetchRegistrations();
        }
    }, [isAuthenticated, fetchRegistrations]);

    // ─── Auth Handlers ─────────────────────────────────────────────
    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (passwordInput === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            sessionStorage.setItem("kaalrav_admin_auth", "true");
            setAuthError("");
        } else {
            setAuthError("Incorrect password. Please try again.");
        }
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        sessionStorage.removeItem("kaalrav_admin_auth");
        setPasswordInput("");
    };

    // ─── Payment Status Update ────────────────────────────────────
    const updatePaymentStatus = async (id: number, status: "verified" | "rejected") => {
        setUpdatingId(id);
        try {
            const now = new Date().toISOString();
            const updateData = status === "verified"
                ? { payment_status: status, verified_at: now }
                : { payment_status: status, verified_at: null };

            const { error } = await supabase
                .from("registrations")
                .update(updateData)
                .eq("id", id);

            if (error) {
                console.error("Error updating payment status:", error);
                alert(`Failed to update status: ${error.message}`);
            } else {
                const verifiedAt = status === "verified" ? now : null;
                setRegistrations((prev) =>
                    prev.map((r) => (r.id === id ? { ...r, payment_status: status, verified_at: verifiedAt } : r))
                );

                // Send confirmation email only on verify
                if (status === "verified") {
                    const row = registrations.find((r) => r.id === id);
                    if (row) {
                        // Gather all verified registrations for this email to include in the email
                        const allForEmail = registrations.filter(
                            (r) => r.leader_email === row.leader_email && (r.payment_status === "verified" || r.id === id)
                        );
                        try {
                            await sendConfirmationEmail({
                                name: row.leader_name,
                                email: row.leader_email,
                                phone: row.leader_phone,
                                college: row.college_name || "",
                                events: allForEmail.map((r) => {
                                    const members = Array.isArray(r.team_members) ? r.team_members : [];
                                    const gender = r.is_male ? "male" as const : r.is_female ? "female" as const : undefined;
                                    return {
                                        eventName: r.event_name,
                                        members: members
                                            .map((m) => `${m.name?.trim()} (${m.phone?.trim()})`)
                                            .filter((s) => s.length > 3)
                                            .join(", "),
                                        memberCount: members.filter((m) => m.name?.trim()).length + 1,
                                        ...(gender ? { gender } : {}),
                                    };
                                }),
                            });
                            console.log("✅ Confirmation email sent for", row.leader_email);
                        } catch (emailErr) {
                            console.error("❌ Email send failed:", emailErr);
                            // Don't block — payment is already verified
                        }
                    }
                }
            }
        } finally {
            setUpdatingId(null);
        }
    };

    // ─── UTR Update ─────────────────────────────────────────────────
    const updateUtr = async (id: number) => {
        const trimmed = editingUtrValue.trim();
        if (!trimmed) return;
        setUpdatingId(id);
        try {
            const { error } = await supabase
                .from("registrations")
                .update({ utr_number: trimmed, payment_status: "pending" })
                .eq("id", id);
            if (error) {
                alert(`Failed to update UTR: ${error.message}`);
            } else {
                setRegistrations((prev) =>
                    prev.map((r) => (r.id === id ? { ...r, utr_number: trimmed, payment_status: "pending" } : r))
                );
                setEditingUtrId(null);
            }
        } finally {
            setUpdatingId(null);
        }
    };

    // ─── CSV Download ──────────────────────────────────────────────
    const downloadCsv = () => {
        const headers = ["Name", "Email", "Phone", "College", "Event", "Fees", "UTR", "Status", "Verified At", "Team Members", "Date"];
        const rows = filteredRegistrations.map((r) => [
            r.leader_name,
            r.leader_email,
            r.leader_phone,
            r.college_name || "",
            r.event_name,
            r.total_fees || 0,
            r.utr_number || "",
            (r.payment_status || "pending").charAt(0).toUpperCase() + (r.payment_status || "pending").slice(1),
            r.verified_at ? new Date(r.verified_at).toLocaleString() : "—",
            Array.isArray(r.team_members) ? r.team_members.map((m) => `${m.name} (${m.phone})`).join("; ") : "",
            new Date(r.created_at).toLocaleString(),
        ]);

        const escape = (val: any) => {
            const str = String(val).replace(/"/g, '""');
            return `"${str}"`;
        };

        const csv = [headers.map(escape).join(","), ...rows.map((row) => row.map(escape).join(","))].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `kaalrav26_registrations_${filter}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    // ─── Filtering & Search ───────────────────────────────────────
    const filteredRegistrations = registrations.filter((r) => {
        // Filter by status
        if (filter !== "all" && (r.payment_status || "pending") !== filter) return false;

        // Search
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            return (
                r.leader_name?.toLowerCase().includes(q) ||
                r.leader_email?.toLowerCase().includes(q) ||
                r.utr_number?.toLowerCase().includes(q) ||
                r.event_name?.toLowerCase().includes(q)
            );
        }
        return true;
    });

    // ─── Status Badge ─────────────────────────────────────────────
    const getStatusBadge = (status: string | null) => {
        const s = status || "pending";
        const styles: Record<string, string> = {
            pending: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
            verified: "bg-green-500/20 text-green-300 border-green-500/30",
            rejected: "bg-red-500/20 text-red-300 border-red-500/30",
        };
        return (
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${styles[s] || styles.pending}`}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
            </span>
        );
    };

    // Stats
    const stats = {
        total: registrations.length,
        pending: registrations.filter((r) => (r.payment_status || "pending") === "pending").length,
        verified: registrations.filter((r) => r.payment_status === "verified").length,
        rejected: registrations.filter((r) => r.payment_status === "rejected").length,
    };

    // ════════════════════════════════════════════════════════════════
    // LOGIN GATE
    // ════════════════════════════════════════════════════════════════
    if (!isAuthenticated) {
        return (
            <div className="min-h-screen w-full flex items-center justify-center px-4" style={{ background: "#0b0b0b" }}>
                <div className="w-full max-w-md">
                    <div className="bg-[#141414] border border-gray-800 rounded-2xl p-8 shadow-2xl">
                        <div className="text-center mb-8">
                            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center mb-4 border border-blue-500/20">
                                <ShieldCheck className="w-8 h-8 text-blue-400" />
                            </div>
                            <h1 className="text-2xl font-bold text-white mb-2">Admin Dashboard</h1>
                            <p className="text-gray-400 text-sm">Kaalrav'26 Payment Verification</p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">Password</label>
                                <input
                                    type="password"
                                    value={passwordInput}
                                    onChange={(e) => {
                                        setPasswordInput(e.target.value);
                                        setAuthError("");
                                    }}
                                    placeholder="Enter admin password"
                                    className="w-full h-12 px-4 bg-[#1a1a1a] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                                    autoFocus
                                />
                            </div>

                            {authError && (
                                <p className="text-red-400 text-sm text-center">{authError}</p>
                            )}

                            <button
                                type="submit"
                                className="w-full h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-blue-500/25"
                            >
                                Access Dashboard
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        );
    }

    // ════════════════════════════════════════════════════════════════
    // ADMIN DASHBOARD
    // ════════════════════════════════════════════════════════════════
    return (
        <div className="min-h-screen w-full px-4 py-8 pt-24" style={{ background: "#0b0b0b" }}>
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Payment Dashboard</h1>
                        <p className="text-gray-400 text-sm mt-1">Kaalrav'26 Registration Verification</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={downloadCsv}
                            disabled={filteredRegistrations.length === 0}
                            className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 hover:bg-emerald-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm"
                        >
                            <Download className="w-4 h-4" />
                            CSV
                        </button>
                        <button
                            onClick={fetchRegistrations}
                            disabled={loading}
                            className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] border border-gray-700 rounded-lg text-gray-300 hover:text-white hover:border-gray-600 transition-colors text-sm"
                        >
                            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                            Refresh
                        </button>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 hover:bg-red-500/20 transition-colors text-sm"
                        >
                            <LogOut className="w-4 h-4" />
                            Logout
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: "Total", value: stats.total, color: "border-blue-500/30 bg-blue-500/5" },
                        { label: "Pending", value: stats.pending, color: "border-yellow-500/30 bg-yellow-500/5" },
                        { label: "Verified", value: stats.verified, color: "border-green-500/30 bg-green-500/5" },
                        { label: "Rejected", value: stats.rejected, color: "border-red-500/30 bg-red-500/5" },
                    ].map((stat) => (
                        <div key={stat.label} className={`rounded-xl border p-4 ${stat.color}`}>
                            <p className="text-gray-400 text-xs uppercase tracking-wide">{stat.label}</p>
                            <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Filter Tabs + Search */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="flex bg-[#141414] border border-gray-800 rounded-lg p-1 gap-1">
                        {(["all", "pending", "verified", "rejected"] as FilterStatus[]).map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${filter === f
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                {f.charAt(0).toUpperCase() + f.slice(1)}
                            </button>
                        ))}
                    </div>

                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search by name, email, UTR, or event..."
                            className="w-full h-10 pl-10 pr-4 bg-[#141414] border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors text-sm"
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="bg-[#141414] border border-gray-800 rounded-xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-800">
                                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Name</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Email</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-medium hidden md:table-cell">Phone</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-medium hidden lg:table-cell">College</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Event</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-medium hidden sm:table-cell">Fees</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-medium">UTR</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Status</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-medium hidden lg:table-cell">Verified At</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading && registrations.length === 0 ? (
                                    <tr>
                                        <td colSpan={10} className="text-center py-12 text-gray-500">
                                            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2" />
                                            Loading registrations...
                                        </td>
                                    </tr>
                                ) : filteredRegistrations.length === 0 ? (
                                    <tr>
                                        <td colSpan={10} className="text-center py-12 text-gray-500">
                                            No registrations found.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredRegistrations.map((r) => (
                                        <tr key={`${r.id}-${r.event_name}`} className="border-b border-gray-800/50 hover:bg-white/[0.02] transition-colors">
                                            <td className="px-4 py-3 text-white font-medium">{r.leader_name}</td>
                                            <td className="px-4 py-3 text-gray-300 max-w-[200px] truncate">{r.leader_email}</td>
                                            <td className="px-4 py-3 text-gray-300 hidden md:table-cell">{r.leader_phone}</td>
                                            <td className="px-4 py-3 text-gray-300 hidden lg:table-cell max-w-[160px] truncate" title={r.college_name}>{r.college_name || "—"}</td>
                                            <td className="px-4 py-3 text-gray-300">{r.event_name}</td>
                                            <td className="px-4 py-3 text-gray-300 hidden sm:table-cell">₹{r.total_fees || 0}</td>
                                            <td className="px-4 py-3 font-mono text-xs">
                                                {editingUtrId === r.id ? (
                                                    <div className="flex items-center gap-1">
                                                        <input
                                                            type="text"
                                                            value={editingUtrValue}
                                                            onChange={(e) => setEditingUtrValue(e.target.value)}
                                                            className="w-28 h-7 px-2 bg-[#0a0a0a] border border-amber-500/50 rounded text-white text-xs font-mono focus:outline-none"
                                                            autoFocus
                                                        />
                                                        <button
                                                            onClick={() => updateUtr(r.id)}
                                                            disabled={updatingId === r.id}
                                                            className="p-1 rounded bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-colors"
                                                            title="Save"
                                                        >
                                                            <Check className="w-3.5 h-3.5" />
                                                        </button>
                                                        <button
                                                            onClick={() => setEditingUtrId(null)}
                                                            className="p-1 rounded bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                                                            title="Cancel"
                                                        >
                                                            <X className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="text-gray-300">{r.utr_number || "—"}</span>
                                                        {r.payment_status === "rejected" && (
                                                            <button
                                                                onClick={() => {
                                                                    setEditingUtrId(r.id);
                                                                    setEditingUtrValue(r.utr_number || "");
                                                                }}
                                                                className="p-1 rounded bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 transition-colors"
                                                                title="Edit UTR"
                                                            >
                                                                <Pencil className="w-3 h-3" />
                                                            </button>
                                                        )}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-4 py-3">{getStatusBadge(r.payment_status)}</td>
                                            <td className="px-4 py-3 text-gray-400 text-xs hidden lg:table-cell">
                                                {r.verified_at ? new Date(r.verified_at).toLocaleString() : "—"}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => updatePaymentStatus(r.id, "verified")}
                                                        disabled={updatingId === r.id || r.payment_status === "verified"}
                                                        className="p-1.5 rounded-md bg-green-500/10 text-green-400 hover:bg-green-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                                        title="Verify"
                                                    >
                                                        <ShieldCheck className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => updatePaymentStatus(r.id, "rejected")}
                                                        disabled={updatingId === r.id || r.payment_status === "rejected"}
                                                        className="p-1.5 rounded-md bg-red-500/10 text-red-400 hover:bg-red-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                                        title="Reject"
                                                    >
                                                        <ShieldX className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Footer count */}
                    <div className="px-4 py-3 border-t border-gray-800 text-gray-500 text-xs">
                        Showing {filteredRegistrations.length} of {registrations.length} registrations
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminPage;
