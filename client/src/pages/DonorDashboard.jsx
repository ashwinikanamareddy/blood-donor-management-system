import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { MapPin, Power, Bell, CheckCircle, Clock, LayoutDashboard, History, User, LogOut, ChevronRight } from 'lucide-react';
import { db } from '../firebase';
import { collection, query, where, orderBy, onSnapshot, writeBatch, doc, serverTimestamp } from 'firebase/firestore';

const DonorDashboard = () => {
    const { currentUser, logout } = useAuth();
    const [isAvailable, setIsAvailable] = useState(true);
    const [notifications, setNotifications] = useState([]);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [loading, setLoading] = useState(false);

    // Listen for Notifications
    useEffect(() => {
        if (!currentUser) return;

        const q = query(
            collection(db, 'notifications'),
            where('donorUid', '==', currentUser.uid),
            where('status', '==', 'UNREAD'),
            orderBy('createdAt', 'desc')
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const notifs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setNotifications(notifs);
        });

        return () => unsubscribe();
    }, [currentUser]);

    const handleResponse = async (notification, response) => {
        // response: 'YES' or 'NO'
        if (!currentUser) return;
        setLoading(true);

        try {
            const batch = writeBatch(db);

            // 1. Update matchedDonors status
            // Path: bloodRequests/{requestId}/matchedDonors/{donorUid}
            const matchRef = doc(db, `bloodRequests/${notification.requestId}/matchedDonors`, currentUser.uid);
            batch.update(matchRef, {
                response: response,
                respondedAt: serverTimestamp(),
                status: 'RESPONDED'
            });

            // 2. Add to donorResponses collection
            const responseRef = doc(collection(db, 'donorResponses'));
            batch.set(responseRef, {
                requestId: notification.requestId,
                donorUid: currentUser.uid,
                response: response, // 'YES' or 'NO'
                respondedAt: serverTimestamp(),
                bloodGroup: notification.bloodGroup,
                hospital: notification.hospital
            });

            // 3. Update Notification status to hide it
            const notifRef = doc(db, 'notifications', notification.id);
            batch.update(notifRef, {
                status: 'RESPONDED'
            });

            await batch.commit();

            // Optional: Show success toast/alert
            console.log(`Responded ${response} to request ${notification.requestId}`);

        } catch (error) {
            console.error("Error responding:", error);
            alert("Failed to send response. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const SidebarItem = ({ id, icon: Icon, label }) => (
        <button
            onClick={() => setActiveTab(id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition font-medium ${activeTab === id ? 'bg-blood-600 text-white shadow-lg shadow-blood-600/20' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}`}
        >
            <Icon className="h-5 w-5" />
            {label}
        </button>
    );

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-gray-200 p-6 flex flex-col">
                <div className="mb-8 px-2">
                    <span className="text-xl font-bold font-display text-white">Blood<span className="text-blood-500">Ping</span></span>
                    <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider">Donor Portal</p>
                </div>

                <nav className="flex-1 space-y-2">
                    <SidebarItem id="dashboard" icon={LayoutDashboard} label="Overview" />
                    <SidebarItem id="history" icon={History} label="Donation History" />
                    <SidebarItem id="profile" icon={User} label="My Profile" />
                </nav>

                <div className="pt-6 border-t border-gray-200 mt-auto">
                    <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition font-medium">
                        <LogOut className="h-5 w-5" /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 md:p-10 overflow-y-auto">
                {/* Header */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 font-display">Hello, {currentUser?.displayName || 'Hero'}</h1>
                        <p className="text-gray-500">Ready to save lives today?</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className={`flex items-center gap-3 px-4 py-2 rounded-full border transition ${isAvailable ? 'border-green-500/30 bg-green-500/10' : 'border-gray-200 bg-white'}`}>
                            <span className={`w-2 h-2 rounded-full ${isAvailable ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></span>
                            <span className={`text-sm font-bold ${isAvailable ? 'text-green-600' : 'text-gray-500'}`}>{isAvailable ? 'Online' : 'Offline'}</span>
                        </div>
                        <button className="h-10 w-10 bg-white rounded-full flex items-center justify-center border border-gray-200 relative hover:border-gray-300 transition shadow-sm">
                            <Bell className="h-5 w-5 text-gray-300" />
                            {notifications.length > 0 && <span className="absolute top-0 right-0 h-3 w-3 bg-blood-500 rounded-full border-2 border-white"></span>}
                        </button>
                    </div>
                </header>

                {/* Dashboard Tab Content */}
                {activeTab === 'dashboard' && (
                    <div className="space-y-8 animate-fade-in">
                        {/* Availability Toggle Card */}
                        <div className={`p-8 rounded-3xl border transition-all duration-500 relative overflow-hidden ${isAvailable ? 'bg-gradient-to-br from-green-50 to-white border-green-200' : 'bg-white border-gray-200'}`}>
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <Power className="h-32 w-32" />
                            </div>
                            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Availability Status</h2>
                                    <p className="text-gray-500 max-w-md">
                                        {isAvailable
                                            ? "Great! You are visible to nearby patients. Keep your phone handy for alerts."
                                            : "You are currently hidden. Go online to start receiving emergency requests."}
                                    </p>
                                </div>
                                <button
                                    onClick={() => setIsAvailable(!isAvailable)}
                                    className={`px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3 transition shadow-lg transform active:scale-95 ${isAvailable ? 'bg-green-500 text-white shadow-green-500/20 hover:bg-green-600' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}
                                >
                                    <Power className="h-5 w-5" />
                                    {isAvailable ? 'Go Offline' : 'Go Online'}
                                </button>
                            </div>
                        </div>

                        {/* Notifications Feed */}
                        <div>
                            <h3 className="font-bold text-xl text-gray-900 mb-6 flex items-center gap-3">
                                Nearby Emergencies
                                <span className="text-xs bg-blood-600 text-white px-2 py-1 rounded-md">{notifications.length} Active</span>
                            </h3>

                            {notifications.length === 0 ? (
                                <div className="text-center py-12 bg-white rounded-3xl border border-gray-100">
                                    <p className="text-gray-400">No active emergency requests nearby.</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    {notifications.map(notif => (
                                        <div key={notif.id} className="bg-white p-6 rounded-3xl border border-red-100 shadow-sm hover:shadow-md transition relative overflow-hidden group">
                                            {/* decorative */}
                                            <div className="absolute top-0 right-0 w-24 h-24 bg-red-50 rounded-full blur-xl -mr-8 -mt-8"></div>

                                            <div className="flex justify-between items-start mb-6 relative">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-12 w-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-blood-600 font-bold text-lg shadow-sm">
                                                        {notif.bloodGroup}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-lg text-gray-900">{notif.hospital}</h4>
                                                        <div className="flex items-center text-sm text-gray-500 gap-3 mt-1">
                                                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {notif.distanceKm ? `${notif.distanceKm} km` : 'Unknown distance'}</span>
                                                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Just now</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-lg uppercase tracking-wide animate-pulse">
                                                    URGENT
                                                </span>
                                            </div>

                                            <div className="flex gap-3 relative">
                                                <button
                                                    onClick={() => handleResponse(notif, 'NO')}
                                                    disabled={loading}
                                                    className="flex-1 py-3 rounded-xl bg-white border border-gray-200 text-gray-500 text-sm font-bold hover:text-gray-900 hover:border-gray-400 transition hover:bg-gray-50"
                                                >
                                                    Decline
                                                </button>
                                                <button
                                                    onClick={() => handleResponse(notif, 'YES')}
                                                    disabled={loading}
                                                    className="flex-[2] py-3 rounded-xl bg-blood-600 text-white text-sm font-bold shadow-lg shadow-blood-600/20 hover:bg-blood-500 transition flex items-center justify-center gap-2 transform active:scale-95 duration-200"
                                                >
                                                    <CheckCircle className="h-4 w-4" /> YES, I Can Donate
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {activeTab !== 'dashboard' && (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-500 animate-fade-in">
                        <LayoutDashboard className="h-12 w-12 mb-4 opacity-20" />
                        <p>This section is under construction.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default DonorDashboard;
