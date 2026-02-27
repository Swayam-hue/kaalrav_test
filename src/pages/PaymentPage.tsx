import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { supabase } from "@/lib/supabase";
import GradientText from "@/components/GradientText";
import Loader from "@/components/Loader";
import { motion } from "framer-motion";

const PaymentPage = () => {
    const [searchParams] = useSearchParams();
    const emailParam = searchParams.get("email");

    const [loading, setLoading] = useState(true);
    const [pendingRegistrations, setPendingRegistrations] = useState<any[]>([]);
    const [totalDue, setTotalDue] = useState(0);

    const [utrNumber, setUtrNumber] = useState("");
    const [utrError, setUtrError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    // Fallback UPI ID if env fails
    const UPI_ID = import.meta.env.VITE_UPI_ID || "swayamg2005@okhdfcbank";

    useEffect(() => {
        const fetchPendingData = async () => {
            // If no email provided, stop immediately
            if (!emailParam) {
                setLoading(false);
                return;
            }

            try {
                const { data, error } = await supabase
                    .from("registrations")
                    .select("*")
                    .eq("leader_email", emailParam.trim())
                    .eq("payment_status", "pending");

                if (error) {
                    console.error("Error fetching pending registrations:", error);
                } else if (data && data.length > 0) {
                    setPendingRegistrations(data);
                    const sum = data.reduce((acc, curr) => acc + (curr.total_fees || 0), 0);
                    setTotalDue(sum);
                }
            } catch (err) {
                console.error("Failed to fetch data", err);
            } finally {
                setLoading(false);
            }
        };

        fetchPendingData();
    }, [emailParam]);

    const handleSubmitUtr = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return;

        const trimmedUtr = utrNumber.trim();
        if (!trimmedUtr) {
            setUtrError("Please enter your UTR/transaction reference number.");
            return;
        }
        if (trimmedUtr.length < 12) {
            setUtrError("UTR number must be at least 12 digits.");
            return;
        }

        setIsSubmitting(true);
        setUtrError("");

        try {
            // 1. Global Duplication Check
            const { data: existingUtr, error: utrCheckError } = await supabase
                .from("registrations")
                .select("id")
                .eq("utr_number", trimmedUtr)
                .limit(1);

            if (utrCheckError) {
                console.error("Error checking UTR:", utrCheckError);
                setUtrError("Could not verify UTR. Please try again.");
                setIsSubmitting(false);
                return;
            }

            if (existingUtr && existingUtr.length > 0) {
                setUtrError("This UTR number has already been used by someone else.");
                setIsSubmitting(false);
                return;
            }

            // 2. Perform Bulk Update
            const pendingIds = pendingRegistrations.map((r) => r.id);

            const { error: updateError } = await supabase
                .from("registrations")
                .update({ utr_number: trimmedUtr })
                .in("id", pendingIds);

            if (updateError) {
                console.error("Error updating registrations:", updateError);
                setUtrError("Failed to save UTR. Please try again later.");
                setIsSubmitting(false);
                return;
            }

            // Success!
            setSuccess(true);
        } catch (err) {
            console.error("Unexpected error submitting UTR:", err);
            setUtrError("An unexpected error occurred. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // 1. Handle Missing URL Parameter
    if (!emailParam) {
        return (
            <div className="min-h-screen w-full flex flex-col justify-center items-center relative overflow-hidden text-center px-4 pt-20">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
                    Access <GradientText>Denied</GradientText>
                </h2>
                <p className="text-lg md:text-xl text-gray-300 font-light max-w-lg">
                    Please use the exact custom link sent to you via WhatsApp to resolve your payment.
                </p>
            </div>
        );
    }

    // 2. Handle Loading State
    if (loading) {
        return (
            <div className="min-h-screen w-full flex flex-col justify-center items-center">
                <Loader />
                <p className="mt-4 text-gray-400">Locating your registration...</p>
            </div>
        );
    }

    // 3. Handle No Pending Payments found
    if (pendingRegistrations.length === 0) {
        return (
            <div className="min-h-screen w-full flex flex-col justify-center items-center relative overflow-hidden text-center px-4 pt-20">
                <div className="size-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
                    All <GradientText>Settled!</GradientText>
                </h2>
                <p className="text-lg md:text-xl text-gray-300 font-light max-w-xl leading-relaxed">
                    We couldn't find any pending payments for <b>{emailParam}</b>.
                    <br /><br />
                    If you recently submitted your UTR, our team is currently verifying it. Once verified, you will receive your ticket via email.
                </p>
            </div>
        );
    }

    // Construct UPI Link
    const upiLink = `upi://pay?pa=${UPI_ID}&pn=Kaalrav26&am=${totalDue}&cu=INR`;
    const leaderName = pendingRegistrations[0]?.leader_name || "Participant";

    // 4. Handle Success State
    if (success) {
        return (
            <div className="min-h-screen w-full flex flex-col justify-center items-center relative px-4 pt-20 text-center">
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-md bg-secondaryBg/30 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                    <div className="size-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="size-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">UTR Submitted Successfully!</h2>
                    <p className="text-gray-300 mb-6">
                        Thank you, {leaderName}. We have saved your transaction reference (<b>{utrNumber}</b>).
                    </p>
                    <p className="text-sm text-gray-400 mb-8">
                        Our admin team will verify your payment within 24 hours. Your ticket will be emailed to <b>{emailParam}</b> once verified.
                    </p>
                    <button
                        onClick={() => window.location.href = '/'}
                        className="w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors font-medium"
                    >
                        Return to Home
                    </button>
                </motion.div>
            </div>
        );
    }

    // 5. Main Payment Checkout View
    return (
        <div className="min-h-screen w-full flex justify-center py-32 px-4 relative overflow-hidden">
            {/* Background decoration elements */}
            <div className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-5xl z-10 flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:gap-10">

                {/* Title Section (Top Left on Desktop) */}
                <div className="lg:col-start-1 lg:row-start-1 flex flex-col justify-end">
                    <h1 className="text-4xl font-bold mb-2 text-white">Complete Registration</h1>
                    <p className="text-xl text-gray-400">Total Due: <GradientText className="font-bold">₹{totalDue}</GradientText></p>
                    <p className="text-gray-400 mt-1">Hello {leaderName}, you have {pendingRegistrations.length} pending event(s).</p>
                </div>

                {/* Left Column Modal Box */}
                <div className="bg-secondaryBg/50 border border-white/10 rounded-2xl p-6 backdrop-blur-sm flex flex-col items-center lg:col-start-1 lg:row-start-2 h-full">

                    <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-white">
                        <svg className="size-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                        </svg>
                        Scan & Pay (Desktop)
                    </h3>

                    {/* Desktop QR Viewer */}
                    <div className="hidden sm:flex bg-white p-4 rounded-2xl shadow-xl shadow-black/20 mb-6 relative group overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                        <QRCodeSVG
                            value={upiLink}
                            size={220}
                            bgColor={"#ffffff"}
                            fgColor={"#000000"}
                            level={"M"}
                            includeMargin={false}
                        />
                    </div>

                    {/* Mobile UPI Deep Link Buttons */}
                    <div className="w-full max-w-md sm:hidden mb-4 mt-2">
                        <p className="text-sm font-medium text-gray-400 mb-3 text-center">Tap to Pay via UPI App</p>
                        <div className="grid grid-cols-2 gap-3">
                            <a
                                href={`tez://upi/pay?pa=${UPI_ID}&pn=Kaalrav26&am=${totalDue}&cu=INR`}
                                className="flex items-center justify-center py-3.5 bg-[#1e2329] border border-white/10 rounded-xl hover:bg-[#2a3038] transition-colors shadow-lg active:scale-95 font-bold text-white text-base"
                            >
                                GPay
                            </a>
                            <a
                                href={`phonepe://pay?pa=${UPI_ID}&pn=Kaalrav26&am=${totalDue}&cu=INR`}
                                className="flex items-center justify-center py-3.5 bg-[#1e2329] border border-white/10 rounded-xl hover:bg-[#2a3038] transition-colors shadow-lg active:scale-95 font-bold text-white text-base"
                            >
                                PhonePe
                            </a>
                            <a
                                href={`paytmmp://pay?pa=${UPI_ID}&pn=Kaalrav26&am=${totalDue}&cu=INR`}
                                className="flex items-center justify-center py-3.5 bg-[#1e2329] border border-white/10 rounded-xl hover:bg-[#2a3038] transition-colors shadow-lg active:scale-95 font-bold text-white text-base"
                            >
                                Paytm
                            </a>
                            <a
                                href={upiLink}
                                className="flex items-center justify-center py-3.5 bg-gradient-to-br from-blue-600/40 to-purple-600/40 border border-purple-500/30 rounded-xl hover:from-blue-600/60 hover:to-purple-600/60 transition-colors shadow-[0_0_15px_rgba(79,70,229,0.2)] active:scale-95 font-bold text-white text-base"
                            >
                                Other Apps
                            </a>
                        </div>
                    </div>

                    <p className="text-gray-400 text-sm text-center max-w-sm mt-2">
                        <span className="text-gray-300 font-medium">{UPI_ID}</span><br />
                        Make sure to pay exactly ₹{totalDue} to prevent verification issues.
                    </p>

                </div>

                {/* Right Column: Events breakdown & UTR Submission */}
                <div className="flex flex-col justify-between gap-6 lg:col-start-2 lg:row-start-2 h-full">

                    <div className="bg-background/80 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
                        <h3 className="text-lg font-bold mb-4 border-b border-white/10 pb-2 text-white">Pending Events</h3>
                        <div className="space-y-4 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                            {pendingRegistrations.map((reg) => (
                                <div key={reg.id} className="flex justify-between items-center group">
                                    <div>
                                        <p className="font-medium text-white group-hover:text-purple-300 transition-colors">{reg.event_name}</p>
                                        <p className="text-xs text-gray-500">ID: {reg.id.substring(0, 8)}</p>
                                    </div>
                                    <p className="font-semibold text-gray-300">₹{reg.total_fees}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                            <p className="text-gray-400 font-medium">Total to Pay</p>
                            <p className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">₹{totalDue}</p>
                        </div>
                    </div>

                    <div className="bg-background/80 border border-white/10 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
                        {/* Subtle highlight effect */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl" />

                        <h3 className="text-xl font-bold mb-2 text-white">Submit Reference Number</h3>
                        <p className="text-sm text-gray-400 mb-6">
                            After paying ₹{totalDue}, enter the 12-digit UTR or Reference Number from your bank/UPI app here.
                        </p>

                        <form onSubmit={handleSubmitUtr}>
                            <div className="mb-4">
                                <input
                                    type="text"
                                    placeholder="e.g. 408215647890"
                                    value={utrNumber}
                                    onChange={(e) => {
                                        setUtrNumber(e.target.value);
                                        if (utrError) setUtrError("");
                                    }}
                                    className={`w-full h-14 bg-background border ${utrError ? 'border-red-500 shadow-[0_0_10px_rgba(255,0,0,0.3)]' : 'border-white/20 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.3)]'} rounded-xl px-4 text-white placeholder-gray-500 outline-none transition-all text-lg tracking-wider font-mono`}
                                    maxLength={20}
                                />
                                {utrError && (
                                    <p className="text-red-400 text-sm mt-2 flex items-center gap-1">
                                        <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {utrError}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting || !utrNumber.trim()}
                                className="w-full h-14 bg-white text-black hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-bold text-lg transition-all flex justify-center items-center gap-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Verifying...
                                    </>
                                ) : (
                                    "Submit Payment"
                                )}
                            </button>
                        </form>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default PaymentPage;
