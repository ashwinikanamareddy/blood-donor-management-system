import React from 'react';
import { Activity, PlusCircle, Users, Droplet, Clock, AlertTriangle, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

const HospitalDashboard = () => {
    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
            {/* Navbar Stub for Hospital */}
            <nav className="border-b border-gray-200 bg-white px-8 py-5 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2">
                    <span className="text-xl font-bold font-display text-gray-900">Blood<span className="text-blood-600">Ping</span></span>
                </Link>
                <div className="flex items-center gap-6">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <input className="bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-sm text-gray-900 focus:outline-none focus:border-blood-500 transition w-64" placeholder="Search Request ID or Donor..." />
                    </div>
                    <div className="h-10 w-10 bg-blood-600 rounded-full flex items-center justify-center font-bold text-white shadow-lg shadow-blood-600/20">
                        C
                    </div>
                </div>
            </nav>

            <div className="flex-1 p-8 bg-gray-50">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold flex items-center gap-3 font-display">
                            <div className="p-2 bg-white rounded-lg border border-gray-200 text-blood-600 shadow-sm">
                                <Activity className="h-6 w-6" />
                            </div>
                            City Hospital Dashboard
                        </h1>
                        <p className="text-gray-500 mt-2 ml-14">Manage emergency blood requests and live inventory.</p>
                    </div>
                    <button className="bg-gradient-to-r from-blood-600 to-blood-500 hover:to-blood-600 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-xl shadow-blood-600/20 transform hover:-translate-y-1 transition">
                        <PlusCircle className="h-5 w-5" /> Raise Emergency Request
                    </button>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition duration-300">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-gray-500 text-sm font-bold uppercase tracking-wider">Active Emergencies</h3>
                            <AlertTriangle className="h-5 w-5 text-red-500" />
                        </div>
                        <p className="text-4xl font-bold text-gray-900 font-display">4</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition duration-300">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-gray-500 text-sm font-bold uppercase tracking-wider">Responded Donors</h3>
                            <Users className="h-5 w-5 text-blood-400" />
                        </div>
                        <p className="text-4xl font-bold text-green-500 font-display">12</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition duration-300">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-gray-500 text-sm font-bold uppercase tracking-wider">Total Units Needed</h3>
                            <Droplet className="h-5 w-5 text-blood-500" />
                        </div>
                        <p className="text-4xl font-bold text-gray-900 font-display">8</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition duration-300">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-gray-500 text-sm font-bold uppercase tracking-wider">Critical Low Stock</h3>
                            <Activity className="h-5 w-5 text-orange-500" />
                        </div>
                        <p className="text-4xl font-bold text-red-500 font-display">AB-</p>
                    </div>
                </div>

                <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-lg">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                        <h3 className="text-xl font-bold text-gray-900">Recent Requests</h3>
                        <button className="text-sm font-medium text-gray-500 flex items-center gap-2 hover:text-blood-600 transition">
                            <Filter className="h-4 w-4" /> Filter
                        </button>
                    </div>
                    <table className="w-full text-left">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-5 text-gray-500 text-xs font-bold uppercase tracking-wider">Request ID</th>
                                <th className="p-5 text-gray-500 text-xs font-bold uppercase tracking-wider">Patient Name</th>
                                <th className="p-5 text-gray-500 text-xs font-bold uppercase tracking-wider">Blood Group</th>
                                <th className="p-5 text-gray-500 text-xs font-bold uppercase tracking-wider">Status</th>
                                <th className="p-5 text-gray-500 text-xs font-bold uppercase tracking-wider">Time</th>
                                <th className="p-5 text-gray-500 text-xs font-bold uppercase tracking-wider">Responders</th>
                                <th className="p-5 text-gray-500 text-xs font-bold uppercase tracking-wider text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            <tr className="hover:bg-gray-50 transition">
                                <td className="p-5 font-mono text-sm text-gray-500">REQ-9921</td>
                                <td className="p-5 font-bold text-gray-900">Suresh Kumar</td>
                                <td className="p-5"><span className="bg-blood-50 text-blood-600 border border-blood-100 px-3 py-1 rounded-lg font-bold text-xs">O+</span></td>
                                <td className="p-5"><span className="flex items-center gap-2 text-yellow-500 text-sm font-medium"><span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse"></span>Active</span></td>
                                <td className="p-5 text-gray-500 text-sm">2 mins ago</td>
                                <td className="p-5 flex items-center gap-2 text-gray-900 font-medium"><Users className="h-4 w-4 text-gray-400" /> 3</td>
                                <td className="p-5 text-right"><button className="text-blood-600 hover:text-blood-700 text-sm font-bold">Manage</button></td>
                            </tr>
                            <tr className="hover:bg-gray-50 transition">
                                <td className="p-5 font-mono text-sm text-gray-500">REQ-9920</td>
                                <td className="p-5 font-bold text-gray-900">Anita Roy</td>
                                <td className="p-5"><span className="bg-blood-50 text-blood-600 border border-blood-100 px-3 py-1 rounded-lg font-bold text-xs">B-</span></td>
                                <td className="p-5"><span className="flex items-center gap-2 text-green-500 text-sm font-medium"><CheckCircle className="h-3 w-3" />Fulfilled</span></td>
                                <td className="p-5 text-gray-500 text-sm">15 mins ago</td>
                                <td className="p-5 flex items-center gap-2 text-gray-900 font-medium"><Users className="h-4 w-4 text-gray-400" /> 5</td>
                                <td className="p-5 text-right"><button className="text-gray-500 hover:text-gray-900 text-sm font-bold">View</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default HospitalDashboard;
