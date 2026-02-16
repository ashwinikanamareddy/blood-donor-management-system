import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Droplet, Menu, X, Heart, Shield, Phone, Facebook, Twitter, Instagram } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { currentUser, logout } = useAuth();
    const location = useLocation();

    // Hide Layout for Auth pages and Dashboards if desired, but sticking to requested "Sticky top navbar" globally or just Landing.
    // The user requested Dashboards to have "Left sidebar navigation", so this Layout might be for Public pages mainly.
    // We'll make it adaptive or use a different layout for Dashboards. 
    // For now, let's wrap everything and hide Navbar on Dashboard routes if we implement a specific Dashboard Layout.

    const isDashboard = location.pathname.includes('dashboard');

    return (
        <div className="flex flex-col min-h-screen">
            {/* Sticky Navbar */}
            <nav className="fixed top-0 w-full z-50 glass-panel border-b border-gray-100 bg-white/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="bg-blood-600 p-2 rounded-xl text-white shadow-lg shadow-blood-600/30 group-hover:scale-105 transition duration-300">
                                <Droplet className="h-6 w-6 fill-current" />
                            </div>
                            <span className="text-2xl font-bold font-display tracking-tight text-gray-900">Blood<span className="text-blood-600">Ping</span></span>
                        </Link>

                        {/* Desktop Menu */}
                        {!isDashboard && (
                            <div className="hidden md:flex items-center space-x-8">
                                <Link to="/" className="text-gray-600 hover:text-blood-600 transition font-medium">Home</Link>
                                <a href="#how-it-works" className="text-gray-600 hover:text-blood-600 transition font-medium">How It Works</a>
                                <a href="#features" className="text-gray-600 hover:text-blood-600 transition font-medium">Features</a>
                            </div>
                        )}

                        {/* Auth Buttons */}
                        <div className="hidden md:flex items-center space-x-4">
                            {currentUser ? (
                                <div className="flex items-center gap-4">
                                    <span className="text-gray-600 text-sm">Hi, {currentUser.displayName}</span>
                                    <button onClick={logout} className="text-sm font-medium text-gray-500 hover:text-blood-600">Logout</button>
                                    <Link to={currentUser.role === 'patient' ? '/patient-dashboard' : '/donor-dashboard'} className="px-5 py-2.5 bg-blood-600 hover:bg-blood-500 text-white rounded-full font-semibold shadow-lg shadow-blood-600/20 transition transform hover:-translate-y-0.5">
                                        Dashboard
                                    </Link>
                                </div>
                            ) : (
                                <>
                                    <Link to="/login" className="px-5 py-2.5 border border-gray-200 text-gray-600 rounded-full font-medium hover:border-blood-600 hover:text-blood-600 transition">
                                        Login
                                    </Link>
                                    <Link to="/register" className="px-5 py-2.5 bg-blood-600 hover:bg-blood-500 text-white rounded-full font-semibold shadow-lg shadow-blood-600/20 transition transform hover:-translate-y-0.5 flex items-center gap-2">
                                        <Heart className="h-4 w-4 fill-current" /> Be a Donor
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden">
                            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-600 hover:text-blood-600">
                                {mobileMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden bg-white border-t border-gray-100 absolute w-full px-4 py-6 space-y-4 shadow-xl">
                        <Link to="/" className="block text-lg font-medium text-gray-600 hover:text-blood-600">Home</Link>
                        <Link to="/login" className="block text-lg font-medium text-gray-600 hover:text-blood-600">Login</Link>
                        <Link to="/register" className="block text-lg font-medium text-gray-600 hover:text-blood-600">Register</Link>
                    </div>
                )}
            </nav>

            {/* Main Content */}
            <main className="flex-1 w-full pt-20">
                {children}
            </main>

            {/* Footer */}
            {!isDashboard && (
                <footer className="bg-white border-t border-gray-100 py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            <div className="col-span-1 md:col-span-2">
                                <Link to="/" className="flex items-center gap-2 mb-4">
                                    <Droplet className="h-6 w-6 text-blood-600 fill-current" />
                                    <span className="text-xl font-bold font-display text-gray-900">Blood<span className="text-blood-600">Ping</span></span>
                                </Link>
                                <p className="text-gray-500 leading-relaxed max-w-xs">
                                    Connecting donors and patients in real-time. Because in emergencies, every second counts.
                                </p>
                            </div>

                            <div>
                                <h4 className="font-bold text-gray-900 mb-4">Platform</h4>
                                <ul className="space-y-2 text-gray-500 text-sm">
                                    <li><a href="#" className="hover:text-blood-600 transition">How it Works</a></li>
                                    <li><a href="#" className="hover:text-blood-600 transition">Find Donors</a></li>
                                    <li><a href="#" className="hover:text-blood-600 transition">Hospitals</a></li>
                                    <li><a href="#" className="hover:text-blood-600 transition">About Us</a></li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-bold text-gray-900 mb-4">Contact</h4>
                                <ul className="space-y-2 text-gray-500 text-sm">
                                    <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 98765 43210</li>
                                    <li className="flex items-center gap-2"><Shield className="h-4 w-4" /> support@bloodping.com</li>
                                    <li className="flex gap-4 mt-4">
                                        <a href="#" className="hover:text-blood-600"><Facebook className="h-5 w-5" /></a>
                                        <a href="#" className="hover:text-blood-600"><Twitter className="h-5 w-5" /></a>
                                        <a href="#" className="hover:text-blood-600"><Instagram className="h-5 w-5" /></a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="mt-12 pt-8 border-t border-gray-100 text-center text-gray-400 text-sm">
                            &copy; 2026 BloodPing. All rights reserved. Built for Hackathon.
                        </div>
                    </div>
                </footer>
            )}
        </div>
    );
};

export default Layout;
