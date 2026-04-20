import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Calendar, Clock, MapPin, Users, HeartHandshake, CheckCircle2, UserCheck, Sparkles } from 'lucide-react';

export const EventCalendar: React.FC = () => {
  const { events, toggleRSVP, toggleVolunteer, currentUser } = useAppContext();
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = ['All', 'Cleanup', 'Meeting', 'Festival', 'Workshop'];

  const filteredEvents = activeTab === 'All'
    ? events
    : events.filter(e => e.category === activeTab);

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Neighborhood Calendar & Engagement</h2>
        <p className="text-sm text-gray-500">Discover upcoming initiatives and secure your booking entries.</p>
      </div>

      {/* Category Selection Row */}
      <div className="flex space-x-1.5 overflow-x-auto pb-1">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition uppercase cursor-pointer ${
              activeTab === cat
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid displays */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredEvents.map((event) => {
          const hasRSVP = event.rsvps.includes(currentUser.id);
          const hasVolunteered = event.volunteers.includes(currentUser.id);

          return (
            <div key={event.id} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col justify-between space-y-4 hover:border-gray-200 transition">
              <div className="space-y-3">
                {/* Upper tags */}
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider ${
                    event.category === 'Cleanup' ? 'bg-green-100 text-green-800' :
                    event.category === 'Meeting' ? 'bg-blue-100 text-blue-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {event.category}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">{event.organizer}</span>
                </div>

                {/* Event Name */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 leading-snug">{event.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{event.description}</p>
                </div>

                {/* Schedule Details */}
                <div className="space-y-1.5 border-y border-gray-50 py-3 text-xs text-gray-600 font-medium">
                  <p className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-emerald-600" /> Date: {new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-emerald-600" /> Timing: {event.time}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-emerald-600" /> Area: {event.location}
                  </p>
                </div>

                {/* Participants metrics */}
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-gray-400" /> {event.rsvps.length} Attendees
                  </span>
                  <span className="flex items-center gap-1">
                    <HeartHandshake className="h-3.5 w-3.5 text-gray-400" /> {event.volunteers.length} Active Volunteers
                  </span>
                </div>
              </div>

              {/* Interactions */}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-50">
                <button
                  onClick={() => toggleRSVP(event.id)}
                  className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-bold transition cursor-pointer border ${
                    hasRSVP
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {hasRSVP ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5 text-amber-500" />}
                  {hasRSVP ? 'Attending' : 'RSVP Spot'}
                </button>

                <button
                  onClick={() => toggleVolunteer(event.id)}
                  className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-bold transition cursor-pointer border ${
                    hasVolunteered
                      ? 'bg-teal-50 text-teal-700 border-teal-200'
                      : 'bg-teal-600 text-white hover:bg-teal-700'
                  }`}
                >
                  {hasVolunteered ? <UserCheck className="h-3.5 w-3.5" /> : <HeartHandshake className="h-3.5 w-3.5" />}
                  {hasVolunteered ? 'Signed Up' : 'Volunteer'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default EventCalendar;
