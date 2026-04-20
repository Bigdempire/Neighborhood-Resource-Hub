import React from 'react';
import { useAppContext } from '../context/AppContext';
import { ShieldAlert, AlertTriangle, Calendar, Users, Briefcase, ChevronRight, Activity, Globe } from 'lucide-react';

interface DashboardProps {
  setCurrentTab: (tab: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setCurrentTab }) => {
  const { currentUser, issues, events, posts } = useAppContext();

  // Stats computation
  const pendingIssues = issues.filter(i => i.status === 'Pending').length;
  const resolvedIssues = issues.filter(i => i.status === 'Resolved').length;
  const activeEvents = events.length;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-700 rounded-2xl p-6 md:p-8 text-white shadow-xl overflow-hidden">
        <div className="absolute inset-0 bg-white/5 opacity-20 pointer-events-none">
          <Globe className="h-[250px] w-[250px] absolute -right-10 -bottom-10 opacity-30 transform rotate-12" />
        </div>
        <div className="relative z-10">
          <span className="bg-white/20 text-white font-medium text-xs px-3 py-1 rounded-full uppercase tracking-wide">
            Welcome back, {currentUser.role === 'official' ? 'Administrator' : 'Resident'}
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight mt-3">
            {currentUser.role === 'official'
              ? `Oakwood Municipality Portal`
              : `Welcome to Oakwood Neighborhood`}
          </h1>
          <p className="text-emerald-50 text-sm md:text-lg mt-2 max-w-2xl font-light">
            Working together for a cleaner, safer, more cohesive community.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => setCurrentTab('issues')}
              className="bg-white hover:bg-emerald-50 text-emerald-800 font-semibold text-sm px-5 py-2.5 rounded-xl transition duration-200 shadow-sm"
            >
              Report an Issue
            </button>
            <button
              onClick={() => setCurrentTab('feed')}
              className="bg-emerald-500/20 border border-white/20 hover:bg-white/10 text-white font-medium text-sm px-5 py-2.5 rounded-xl transition duration-200"
            >
              Read Local Updates
            </button>
          </div>
        </div>
      </div>

      {/* Numerical Stats Dashboard */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Pending Matters', value: pendingIssues, icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Issues Resolved', value: resolvedIssues, icon: ShieldAlert, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Upcoming Activities', value: activeEvents, icon: Calendar, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Live Discussions', value: posts.length, icon: Users, color: 'text-sky-600', bg: 'bg-sky-50' }
        ].map((stat, idx) => (
          <div key={idx} className={`${stat.bg} p-5 rounded-xl border border-gray-100/60 shadow-sm flex items-center justify-between`}>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">{stat.label}</span>
              <span className={`text-2xl md:text-3xl font-bold mt-1 block ${stat.color}`}>{stat.value}</span>
            </div>
            <div className={`p-3 rounded-lg ${stat.bg} border border-gray-200/40`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Help & Critical Contacts */}
        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-emerald-600" /> Quick Actions
            </h3>
          </div>
          <div className="space-y-2">
            {[
              { text: 'File a complaint', tab: 'issues' },
              { text: 'Search contact numbers', tab: 'services' },
              { text: 'Join volunteer groups', tab: 'events' },
              { text: 'Post security announcement', tab: 'feed' }
            ].map((act, i) => (
              <button
                key={i}
                onClick={() => setCurrentTab(act.tab)}
                className="w-full text-left p-3 border border-gray-50 bg-gray-50 hover:bg-emerald-50 hover:border-emerald-200 transition text-sm text-gray-700 font-medium rounded-lg flex items-center justify-between group"
              >
                {act.text}
                <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-emerald-600 transition" />
              </button>
            ))}
          </div>
        </div>

        {/* Live System Activity Feed */}
        <div className="lg:col-span-2 bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-gray-800 flex items-center gap-2 border-b border-gray-100 pb-3 mb-4">
              <Activity className="h-5 w-5 text-indigo-600" /> Recent Activity Track
            </h3>
            <div className="space-y-4 max-h-[190px] overflow-y-auto pr-1">
              {issues.slice(0, 3).map((issue) => (
                <div key={issue.id} className="flex items-start justify-between border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-start space-x-3">
                    <div className={`mt-1 p-1.5 rounded-md ${issue.status === 'Resolved' ? 'bg-emerald-100' : 'bg-amber-100'}`}>
                      <span className="block h-2 w-2 rounded-full bg-current" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-800">{issue.title}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">{issue.assignedDept} • Reported by {issue.reporter.name}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2.5 py-1 font-semibold rounded-full ${
                    issue.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' :
                    issue.status === 'In Progress' ? 'bg-indigo-100 text-indigo-800' :
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {issue.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Community Map Mock */}
          <div className="mt-4 p-4 bg-slate-900 text-slate-100 rounded-xl relative overflow-hidden flex flex-col justify-between h-[120px]">
            <div className="z-10">
              <h4 className="text-xs font-bold text-slate-400 tracking-wider uppercase flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span> Virtual Map Tracker
              </h4>
              <p className="text-xs text-slate-300 mt-2">Check the locations of ongoing repairs & assets in Oakwood District.</p>
            </div>
            <button
              onClick={() => setCurrentTab('issues')}
              className="z-10 self-start text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center space-x-1"
  >
              <span>View Map Grid</span> <ChevronRight className="h-3 w-3" />
            </button>
            <div className="absolute right-[-20px] bottom-[-20px] opacity-10 font-mono text-[90px] text-emerald-400 tracking-tighter select-none font-black pointer-events-none">
              MAP
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
