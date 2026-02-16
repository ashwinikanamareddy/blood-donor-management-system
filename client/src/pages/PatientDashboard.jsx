import React, { useState } from 'react';
import MapComponent from '../components/MapComponent';
import { ShieldAlert, Users, Clock, CheckCircle, MapPin, X, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PatientDashboard = () => {
    const [requestActive, setRequestActive] = useState(false);
    const [responders, setResponders] = useState([]);

    const handleRaiseRequest = (e) => {
        e.preventDefault();
        setRequestActive(true);
        // Simulate finding donors
        setTimeout(() => {
            setResponders(prev => [...prev, { id: 1, name: 'Suresh Kumar', dist: '1.2km', eta: '5 min', status: 'ACCEPTED' }]);
        }, 3000);
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">

            {/* Navbar Stub */}
            <nav className="border-b border-gray-200 bg-white px-6 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2">
                    <span className="text-xl font-bold font-display text-gray-900">Blood<span className="text-blood-600">Ping</span></span>
                </Link>
                <div className="px-3 py-1 bg-red-500/10 text-red-500 text-xs font-bold rounded uppercase border border-red-500/20">
                    Patient Portal
                </div>
            </nav>

            <div className="flex-1 flex flex-col md:flex-row relative">
                {/* Sidebar / Panel */}
                <div className="w-full md:w-[450px] bg-white border-r border-gray-200 p-6 flex flex-col z-20 shadow-2xl">
                    {!requestActive ? (
                        <>
                            <div className="mb-8">
                                <h1 className="text-2xl font-bold mb-2 font-display">New Request</h1>
                                <p className="text-gray-400 text-sm">Fill in the details to alert nearby donors.</p>
                            </div>

                            <form onSubmit={handleRaiseRequest} className="space-y-5 flex-1 overflow-y-auto">
                                <div>
                                    <label className="block text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Patient Name</label>
                                    <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blood-500 transition" placeholder="Full Name" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Blood Group</label>
                                        <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blood-500 transition">
                                            <option>A+</option>
                                            <option>O+</option>
                                            <option>B+</option>
                                            <option>AB+</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Units Required</label>
                                        <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blood-500 transition">
                                            <option>1 Unit</option>
                                            <option>2 Units</option>
                                            <option>3 Units</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Hospital Location</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                                        <input type="text" defaultValue="City Hospital, Indiranagar" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pl-12 text-gray-900 focus:outline-none focus:border-blood-500 transition" />
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <button className="w-full py-4 bg-gradient-to-r from-red-600 to-red-500 hover:to-red-600 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(220,38,38,0.4)] animate-pulse transition transform hover:scale-[1.02] flex items-center justify-center gap-2">
                                        <ShieldAlert className="h-6 w-6" />
                                        BROADCAST ALERT
                                    </button>
                                </div>
                            </form>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col h-full animate-fade-in">
                            <div className="bg-red-500/10 border border-red-500/50 p-6 rounded-2xl mb-8 text-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-red-500/20 blur-xl animate-pulse"></div>
                                <div className="relative z-10">
                                    <ShieldAlert className="h-10 w-10 text-red-500 mx-auto mb-3 animate-bounce" />
                                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Emergency Active</h2>
                                    <p className="text-blood-700 text-sm">Scanning 5km radius for donors...</p>
                                </div>
                            </div>

                            <div className="flex justify-between items-end mb-4 px-1">
                                <h3 className="font-bold text-gray-300">Live Responses</h3>
                                <span className="bg-blood-600 text-white text-xs px-2 py-1 rounded-md font-bold">{responders.length} Accepted</span>
                            </div>

                            <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                                {responders.length === 0 && (
                                    <div className="text-center py-12 opacity-50">
                                        <div className="w-12 h-12 border-2 border-gray-600 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
                                        <p>Waiting for donors...</p>
                                    </div>
                                )}
                                {responders.map(resp => (
                                    <div key={resp.id} className="bg-white p-4 rounded-xl border border-gray-100 flex items-center justify-between shadow-sm hover:shadow-md animate-fade-in">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center border border-green-500/30">
                                                <CheckCircle className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-white">{resp.name}</p>
                                                <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                                                    <MapPin className="h-3 w-3" /> {resp.dist} away
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-green-400 font-bold font-mono">{resp.eta}</p>
                                            <p className="text-[10px] text-gray-500 uppercase tracking-widest">ETA</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => setRequestActive(false)}
                                className="mt-6 w-full py-4 bg-white border border-gray-200 hover:bg-gray-50 text-gray-500 rounded-xl font-medium transition"
                            >
                                Cancel Request
                            </button>
                        </div>
                    )}
                </div>

                {/* Map Area */}
                <div className="flex-1 bg-gray-50 relative">
                    <MapComponent />

                    {/* Floating Badge on Map */}
                    <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-gray-200 shadow-2xl z-[400] max-w-xs">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Search Area</span>
                            <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
                        </div>
                        <div className="text-3xl font-bold text-gray-900 font-display">5.0 <span className="text-base text-gray-500 font-sans font-normal">KM Radius</span></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
