
"use client";

import { useEffect, useRef, useState } from "react";
import {
    RecaptchaVerifier,
    signInWithPhoneNumber,
    ConfirmationResult,
    User,
} from "firebase/auth";
import { auth } from "../../lib/firebase";

export default function PhoneLogin() {
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [confirmation, setConfirmation] =
        useState<ConfirmationResult | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const recaptchaRef = useRef<RecaptchaVerifier | null>(null);

    useEffect(() => {
        return () => {
            recaptchaRef.current?.clear();
            recaptchaRef.current = null;
        };
    }, []);

    const sendOTP = async () => {
        setError("");
        setMessage("");

        const cleanedPhone = phone.replace(/\D/g, "");

        if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
            setError("Enter a valid 10-digit Indian mobile number.");
            return;
        }

        try {
            setLoading(true);

            if (!recaptchaRef.current) {
                recaptchaRef.current = new RecaptchaVerifier(
                    auth,
                    "recaptcha-container",
                    { size: "normal" }
                );

                await recaptchaRef.current.render();
            }

            const result = await signInWithPhoneNumber(
                auth,
                `+91${cleanedPhone}`,
                recaptchaRef.current
            );

            setConfirmation(result);
            setMessage("OTP sent successfully to your mobile number.");
        } catch (err) {
            console.error(err);
            setError("Unable to send OTP. Please try again.");
            recaptchaRef.current?.clear();
            recaptchaRef.current = null;
        } finally {
            setLoading(false);
        }
    };

    const verifyOTP = async () => {
        setError("");
        setMessage("");

        if (!confirmation) return;

        if (!/^\d{6}$/.test(otp)) {
            setError("Enter the 6-digit OTP.");
            return;
        }

        try {
            setLoading(true);

            const result = await confirmation.confirm(otp);

            setUser(result.user);
            setMessage("Mobile number verified successfully!");
        } catch (err) {
            console.error(err);
            setError("Invalid OTP. Please check and try again.");
        } finally {
            setLoading(false);
        }
    };

    if (user) {
        return (
            <div>
                <h2>Login successful!</h2>
                <p>Verified mobile: {user.phoneNumber}</p>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-md space-y-4 rounded-xl border p-6">
            <h2 className="text-2xl font-bold">Dara Nexus Login</h2>

            {!confirmation ? (
                <>
                    <label className="block font-medium">
                        Mobile Number
                    </label>

                    <div className="flex gap-2">
                        <span className="rounded border px-3 py-2">+91</span>

                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) =>
                                setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                            }
                            placeholder="Enter mobile number"
                            className="min-w-0 flex-1 rounded border px-3 py-2"
                        />
                    </div>

                    <div id="recaptcha-container" />

                    <button
                        onClick={sendOTP}
                        disabled={loading}
                        className="w-full rounded bg-black px-4 py-3 text-white disabled:opacity-50"
                    >
                        {loading ? "Sending..." : "Send OTP"}
                    </button>
                </>
            ) : (
                <>
                    <label className="block font-medium">
                        Enter 6-digit OTP
                    </label>

                    <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={otp}
                        onChange={(e) =>
                            setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                        }
                        placeholder="Enter OTP"
                        className="w-full rounded border px-3 py-2"
                    />

                    <button
                        onClick={verifyOTP}
                        disabled={loading}
                        className="w-full rounded bg-black px-4 py-3 text-white disabled:opacity-50"
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>

                    <button
                        onClick={() => {
                            setConfirmation(null);
                            setOtp("");
                            setMessage("");
                            setError("");
                        }}
                        className="text-sm underline"
                    >
                        Change mobile number
                    </button>
                </>
            )}

            {message && <p className="text-green-600">{message}</p>}
            {error && <p className="text-red-600">{error}</p>}
        </div>
    );
}
