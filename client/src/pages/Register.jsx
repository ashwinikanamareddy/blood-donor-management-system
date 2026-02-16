import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase'; // Ensure this exports the auth instance
import { checkUserExists, createUserProfile, registerDonor } from '../services/firebaseService';
import { MapPin, Heart, Smartphone, User, Droplet, Mail, Lock, AlertCircle } from 'lucide-react';

const Register = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        bloodGroup: 'A+',
        phone: '',
        location: 'Auto-Detect Location' // Placeholder
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const { fullName, email, password, bloodGroup, phone, location } = formData;

        try {
            // 1. Check for duplicates
            const duplicateCheck = await checkUserExists(email, phone);
            if (duplicateCheck.exists) {
                throw new Error(duplicateCheck.message);
            }

            // 2. Create Firebase Auth User
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // 3. Create User Profile
            await createUserProfile(user.uid, {
                uid: user.uid,
                name: fullName,
                email: email,
                phone: phone,
                role: 'donor', // Defaulting to donor for this form
                createdAt: new Date().toISOString()
            });

            // 4. Register as Donor (Since this is the "Become a Donor" flow)
            await registerDonor(user.uid, {
                bloodGroup: bloodGroup,
                location: location,
                isAvailable: true // Default availability
            });

            // 5. Navigate
            navigate('/donor-dashboard');

        } catch (err) {
            console.error("Registration Error:", err);
            // Show friendly error message
            if (err.code === 'auth/email-already-in-use') {
                setError("Email is already registered. Please login.");
            } else if (err.code === 'auth/weak-password') {
                setError("Password should be at least 6 characters.");
            } else {
                setError(err.message || "Failed to register. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-2xl relative overflow-hidden grid md:grid-cols-2 gap-8 items-center">

                {/* Visual Side (Hidden on Mobile) */}
                <div className="hidden md:block relative z-10">
                    <h2 className="text-4xl font-bold text-gray-900 font-display mb-4">Join the <span className="text-blood-600">Mission</span>.</h2>
                    <p className="text-gray-500 mb-8 leading-relaxed">
                        Become part of a network that saves lives daily. Your registration can mean the difference between life and death for someone nearby.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-200">
                            <div className="w-10 h-10 rounded-full bg-blood-100 flex items-center justify-center text-blood-600"><Heart className="h-5 w-5 fill-current" /></div>
                            <div>
                                <p className="text-gray-900 font-bold">Save Lives</p>
                                <p className="text-xs text-gray-500">Direct impact on your community</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-200">
                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600"><Smartphone className="h-5 w-5" /></div>
                            <div>
                                <p className="text-gray-900 font-bold">Instant Alerts</p>
                                <p className="text-xs text-gray-500">Get notified only when needed</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form Side */}
                <div className="relative z-10">
                    <div className="md:hidden text-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-900 font-display">Sign Up</h2>
                        <p className="text-gray-500">Become a Donor Today</p>
                    </div>

                    {error && (
                        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2 text-red-500 text-sm font-medium">
                            <AlertCircle className="h-4 w-4" /> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="relative">
                            <User className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                            <input
                                required
                                name="fullName"
                                type="text"
                                value={formData.fullName}
                                onChange={handleChange}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pl-12 text-gray-900 focus:outline-none focus:border-blood-500 transition placeholder-gray-500"
                                placeholder="Full Name"
                            />
                        </div>

                        <div className="relative">
                            <Mail className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                            <input
                                required
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pl-12 text-gray-900 focus:outline-none focus:border-blood-500 transition placeholder-gray-500"
                                placeholder="Email Address"
                            />
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                            <input
                                required
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pl-12 text-gray-900 focus:outline-none focus:border-blood-500 transition placeholder-gray-500"
                                placeholder="Create Password"
                                minLength={6}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative">
                                <Droplet className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                                <select
                                    name="bloodGroup"
                                    value={formData.bloodGroup}
                                    onChange={handleChange}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pl-12 text-gray-900 focus:outline-none focus:border-blood-500 transition appearance-none"
                                >
                                    <option>A+</option>
                                    <option>A-</option>
                                    <option>B+</option>
                                    <option>B-</option>
                                    <option>O+</option>
                                    <option>O-</option>
                                    <option>AB+</option>
                                    <option>AB-</option>
                                </select>
                            </div>
                            <div className="relative">
                                <Smartphone className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                                <input
                                    required
                                    name="phone"
                                    type="tel"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pl-12 text-gray-900 focus:outline-none focus:border-blood-500 transition placeholder-gray-500"
                                    placeholder="Phone"
                                />
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute left-4 top-3.5 h-5 w-5 text-gray-400 flex items-center justify-center"><MapPin className="h-5 w-5" /></div>
                            <button type="button" className="w-full bg-gray-50 border border-gray-200 border-dashed rounded-xl px-4 py-3 pl-12 text-left text-gray-500 hover:text-gray-900 hover:border-gray-500 transition text-sm">
                                {formData.location}
                            </button>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 mt-2 bg-blood-600 text-white rounded-xl font-bold hover:bg-blood-700 transition shadow-lg flex items-center justify-center gap-2 transform active:scale-95 duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? "Creating Profile..." : "Complete Registration"}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-gray-500 text-sm">
                        Already registered? <Link to="/login" className="text-blood-500 font-semibold hover:underline">Login here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
