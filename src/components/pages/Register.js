import React, { useState, useContext } from "react";
import { DContext } from "../../context/Datacontext";
import LoginImg from "../../assets/Logo.jpg";

const Register = () => {
    const { setIsAuth, setCurrentUser, BeURL } = useContext(DContext);

    const [name, setName] = useState("");
    const [contact, setContact] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        if (!name || !email || !contact || !password || !confirmPassword) {
            setError("All fields are required");
            setLoading(false);
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            setLoading(false);
            return;
        }

        try {
            const res = await fetch(`${BeURL}/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ fullname: name, email, contact, password }),
            });

            const data = await res.json();
            if (data.success) {
                setIsAuth(true);
                setCurrentUser(data.user);
                window.location.href = "/";
            } else {
                setError(data.message || "Registration failed");
            }
        } catch (err) {
            setError("Server error. Try again!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-stretch bg-white overflow-hidden">
            {/* Left Side - Image Section */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-purple-600 to-purple-900 items-center justify-center p-12 relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-20 right-20 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 left-20 w-72 h-72 bg-purple-300/20 rounded-full blur-3xl"></div>

                {/* Content */}
                <div className="relative z-10 text-center text-white">
                    <div className="mb-8">
                        <div className="inline-flex items-center justify-center h-20 w-20 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 mb-6 shadow-2xl">
                            <span className="text-4xl font-black text-white">P</span>
                        </div>
                    </div>
                    <h2 className="text-5xl font-bold mb-4">Join PCOD</h2>
                    <p className="text-xl text-purple-100 mb-8 max-w-md">Start your journey to better health management</p>
                    <div className="space-y-4 text-purple-100">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-purple-300 rounded-full"></div>
                            <span>Easy setup in minutes</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-purple-300 rounded-full"></div>
                            <span>Expert healthcare guidance</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-purple-300 rounded-full"></div>
                            <span>Your privacy is our priority</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Form Section */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-8 lg:p-12 bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-y-auto max-h-screen">
                <div className="w-full max-w-md py-8">
                    {/* Mobile Logo */}
                    <div className="lg:hidden text-center mb-8">
                        <div className="inline-flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 mb-4 shadow-lg">
                            <span className="text-2xl font-black text-white">P</span>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">PCOD</h1>
                        <p className="text-xs text-purple-600 font-medium">Care Management</p>
                    </div>

                    {/* Form Card */}
                    <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl shadow-xl p-8 hover:border-gray-300/80 transition-all duration-300">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
                        <p className="text-sm text-gray-600 mb-8">Join PCOD to manage your health and connect with care specialists</p>

                        {/* Form */}
                        <form onSubmit={handleRegister} className="space-y-4">
                            {/* Full Name */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Jane Doe"
                                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                                />
                            </div>

                            {/* Contact Number */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Number</label>
                                <input
                                    type="tel"
                                    value={contact}
                                    onChange={(e) => setContact(e.target.value)}
                                    placeholder="+1 (555) 000-0000"
                                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                                />
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                                />
                            </div>

                            {/* Terms Checkbox */}
                            <label className="flex items-start gap-3 cursor-pointer mt-4">
                                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-2 focus:ring-purple-500 mt-1" required />
                                <span className="text-sm text-gray-600">
                                    I agree to the Terms of Service and Privacy Policy
                                </span>
                            </label>

                            {/* Error Message */}
                            {error && (
                                <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium animate-pulse">
                                    {error}
                                </div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-purple-500 text-white font-bold shadow-lg hover:shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-0.5 transition-all duration-300 mt-6 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {loading ? "Creating Account..." : "Create Account"}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="my-6 flex items-center gap-3">
                            <div className="flex-1 h-px bg-gray-200"></div>
                            <span className="text-xs text-gray-500">or</span>
                            <div className="flex-1 h-px bg-gray-200"></div>
                        </div>

                        {/* Login Link */}
                        <p className="text-sm text-center text-gray-600">
                            Already have an account?{' '}
                            <a href="/login" className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                                Sign in
                            </a>
                        </p>
                    </div>

                    {/* Footer Text */}
                    <p className="text-center text-xs text-gray-500 mt-6">
                        Your health data is secure and encrypted
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;