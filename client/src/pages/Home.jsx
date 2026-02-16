import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, ShieldAlert, Activity, ArrowRight, CheckCircle, Smartphone, Users, Shield } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden hero-gradient">
                {/* Background Decorative Blobs */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blood-100/60 rounded-full blur-3xl animate-blob"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blood-50/60 rounded-full blur-3xl animate-blob animation-delay-2000"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blood-50 border border-blood-100 text-blood-600 text-sm font-semibold mb-8 animate-fade-in shadow-[0_0_15px_rgba(244,63,94,0.1)]">
                        <span className="w-2 h-2 rounded-full bg-blood-500 animate-pulse"></span>
                        Real-Time Emergency Network
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight tracking-tight animate-fade-in">
                        Every Drop Counts.<br />
                        <span className="gradient-text">Every Second Matters.</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in">
                        The world's fastest emergency blood donor network. We connect patients with nearby heroes in real-time, saving lives when it matters most.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in">
                        <Link to="/register" className="w-full sm:w-auto px-8 py-5 bg-blood-600 hover:bg-blood-500 text-white rounded-full font-bold text-lg shadow-[0_0_25px_rgba(225,29,72,0.4)] transition transform hover:-translate-y-1 flex items-center justify-center gap-2 group">
                            Become a Donor
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition" />
                        </Link>
                        <Link to="/emergency-request" className="w-full sm:w-auto px-8 py-5 bg-transparent border-2 border-gray-300 hover:border-blood-600 text-gray-700 hover:text-blood-600 rounded-full font-bold text-lg transition transform hover:-translate-y-1 flex items-center justify-center gap-2">
                            <ShieldAlert className="h-5 w-5 text-blood-500" />
                            Emergency Request
                        </Link>
                    </div>

                    {/* Quick Blood Selector */}
                    <div className="mt-16 flex flex-wrap justify-center gap-3 animate-fade-in">
                        {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((type) => (
                            <span key={type} className="px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-600 font-bold hover:border-blood-500 hover:bg-blood-50 hover:text-blood-600 transition cursor-pointer shadow-sm">
                                {type}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-white border-y border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-200">
                        <div>
                            <p className="text-4xl font-bold text-gray-900 mb-1">50k+</p>
                            <p className="text-sm text-gray-500 uppercase tracking-widest">Donors</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-blood-500 mb-1">10k+</p>
                            <p className="text-sm text-gray-500 uppercase tracking-widest">Lives Saved</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-gray-900 mb-1">&lt; 5m</p>
                            <p className="text-sm text-gray-500 uppercase tracking-widest">Response Time</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-gray-900 mb-1">100+</p>
                            <p className="text-sm text-gray-500 uppercase tracking-widest">Hospitals</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-24 bg-gray-50 text-gray-900" id="how-it-works">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 font-display">Simple. Fast. Life-Saving.</h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Our advanced geolocation system ensures that help arrives exactly when and where it's needed.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
                        {/* Connector Line (Desktop) */}
                        <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-200 -z-10"></div>

                        {[
                            { icon: <Users className="h-8 w-8 text-white" />, title: 'Register', desc: 'Sign up in seconds and verify your details.' },
                            { icon: <ShieldAlert className="h-8 w-8 text-white" />, title: 'Get Alerted', desc: 'Receive instant alerts for nearby emergencies.' },
                            { icon: <CheckCircle className="h-8 w-8 text-white" />, title: 'Respond', desc: 'Accept the request with one tap.' },
                            { icon: <Heart className="h-8 w-8 text-white" />, title: 'Save Lives', desc: 'Donate blood and become a hero.' }
                        ].map((step, idx) => (
                            <div key={idx} className="relative flex flex-col items-center text-center">
                                <div className="w-24 h-24 rounded-full bg-blood-600 flex items-center justify-center shadow-xl shadow-blood-600/30 mb-6 border-4 border-white">
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                                <p className="text-gray-600">{step.desc}</p>
                                <div className="absolute -top-4 -right-4 bg-gray-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                                    {idx + 1}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-white" id="features">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 font-display text-gray-900">Why Choose BloodPing?</h2>
                        <p className="text-gray-500 text-lg">Platform built for speed, reliability and impact.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: <Smartphone className="h-10 w-10 text-blood-500" />, title: 'Real-Time Alerts', desc: 'Push notifications reach donors instantly.' },
                            { icon: <MapPin className="h-10 w-10 text-blood-500" />, title: 'Location Matching', desc: 'Smart radius expansion finds the closest donors.' },
                            { icon: <Activity className="h-10 w-10 text-blood-500" />, title: 'Live Tracking', desc: 'Track donor arrival in real-time on the map.' },
                            { icon: <Shield className="h-10 w-10 text-blood-500" />, title: 'Verified System', desc: 'Secure platform with verified hospitals & users.' },
                            { icon: <CheckCircle className="h-10 w-10 text-blood-500" />, title: 'Smart Eligibility', desc: 'Auto-checks donor cooldown periods.' },
                            { icon: <Users className="h-10 w-10 text-blood-500" />, title: 'Community Impact', desc: 'Track your donations and lives saved.' },
                        ].map((feature, idx) => (
                            <div key={idx} className="p-8 rounded-2xl bg-white border border-gray-100 hover:border-blood-200 hover:bg-blood-50/50 shadow-sm hover:shadow-md transition duration-300 group">
                                <div className="mb-6 bg-blood-50 w-16 h-16 rounded-2xl flex items-center justify-center border border-blood-100 group-hover:scale-110 transition">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-blood-600"></div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
                <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-display">Ready to become a hero?</h2>
                    <p className="text-blood-100 text-xl mb-10">Join our community of 50,000+ donors making a difference every single day.</p>
                    <div className="flex justify-center gap-4">
                        <Link to="/register" className="px-10 py-4 bg-white text-blood-600 rounded-full font-bold text-lg shadow-xl hover:bg-gray-100 transition transform hover:-translate-y-1">
                            Join Now
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;
