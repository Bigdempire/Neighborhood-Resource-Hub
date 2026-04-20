import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Issue, IssueStatus } from '../types';
import { ClipboardCheck, MapPin as Pin, Image, Plus, Wrench, CheckCircle, Hourglass, ShieldCheck, FileText } from 'lucide-react';

export const IssueReporter: React.FC = () => {
  const { issues, addIssue, updateIssueStatus, currentUser } = useAppContext();
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<Issue['category']>('Roads & Infrastructure');
  const [photoUrl, setPhotoUrl] = useState('');

  // Status updates for official roles
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [statusComment, setStatusComment] = useState('');
  const [statusToAssign, setStatusToAssign] = useState<IssueStatus>('In Progress');

  // Filter conditions
  const [filter, setFilter] = useState<'All' | 'Pending' | 'In Progress' | 'Resolved'>('All');

  const deptRouting: Record<Issue['category'], string> = {
    'Roads & Infrastructure': 'Municipal Works & Roads',
    'Utilities': 'Water & Electricity Board',
    'Sanitation': 'Waste Management Services',
    'Environment': 'Parks and Forestry Unit',
    'Public Safety': 'Local Law Enforcement'
  };

  const handleCreateIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !location.trim()) return;

    addIssue({
      title,
      description,
      location,
      category,
      assignedDept: deptRouting[category],
      photo: photoUrl.trim() ? photoUrl : 'https://images.unsplash.com/photo-1517089534706-33c2ecbebd31?w=600&auto=format&fit=crop&q=80'
    });

    setTitle('');
    setDescription('');
    setLocation('');
    setPhotoUrl('');
    setShowAddForm(false);
  };

  const handleUpdateStatus = (issueId: string) => {
    if (!statusComment.trim()) return;
    updateIssueStatus(issueId, statusToAssign, statusComment);
    setStatusComment('');
    setSelectedIssueId(null);
  };

  const filteredIssues = filter === 'All'
    ? issues
    : issues.filter(i => i.status === filter);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Issue Tracker & Maintenance</h2>
          <p className="text-sm text-gray-500">Report problems and view local resolution speeds instantly.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center space-x-1 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm px-4 py-2 rounded-xl transition duration-150 shadow-sm"
        >
          <Plus className="h-4 w-4" />
          <span>Report Issue</span>
        </button>
      </div>

      {/* Adding an Issue form */}
      {showAddForm && (
        <form onSubmit={handleCreateIssue} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm space-y-4 animate-fade-in">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <FileText className="h-4 w-4 text-emerald-600" /> Lodge a Citizen Request
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Issue Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Brief summary (e.g. Broken Water Pipe)"
                className="w-full text-sm border border-gray-200 rounded-lg p-2.5"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Classification</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full text-sm border border-gray-200 rounded-lg p-2.5 bg-white cursor-pointer"
              >
                <option value="Roads & Infrastructure">Roads & Infrastructure</option>
                <option value="Utilities">Utilities</option>
                <option value="Sanitation">Sanitation</option>
                <option value="Environment">Environment</option>
                <option value="Public Safety">Public Safety</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Specific Location</label>
            <div className="relative">
              <Pin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Street name, landmark, address"
                className="w-full pl-9 text-sm border border-gray-200 rounded-lg p-2.5"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Further description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide exact status (e.g. Size of pothole, when you noticed it)..."
              className="w-full text-sm border border-gray-200 rounded-lg p-2.5"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Upload Reference Image (Optional URL)</label>
            <div className="relative">
              <Image className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="url"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                placeholder="HTTPS path to photo online"
                className="w-full pl-9 text-sm border border-gray-200 rounded-lg p-2.5"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t pt-3 border-gray-50">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 border border-gray-200 text-sm font-medium rounded-lg hover:bg-gray-50 text-gray-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm rounded-lg"
            >
              Dispatch Report
            </button>
          </div>
        </form>
      )}

      {/* Tabs / Sorting filters */}
      <div className="flex border-b border-gray-200 gap-6">
        {(['All', 'Pending', 'In Progress', 'Resolved'] as const).map(item => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`pb-3 text-sm font-semibold transition cursor-pointer border-b-2 ${
              filter === item
                ? 'border-emerald-600 text-emerald-600 font-bold'
                : 'border-transparent text-gray-400 hover:text-gray-700'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Issue Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredIssues.map((issue) => (
          <div key={issue.id} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm flex flex-col justify-between space-y-4 hover:border-gray-200 transition">
            <div className="space-y-3">
              {/* Header */}
              <div className="flex justify-between items-start">
                <span className={`px-2.5 py-1 text-xs font-bold rounded-md flex items-center gap-1.5 border ${
                  issue.status === 'Resolved'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : issue.status === 'In Progress'
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-800'
                    : 'bg-amber-50 border-amber-200 text-amber-800'
                }`}>
                  {issue.status === 'Resolved' ? <CheckCircle className="h-3 w-3" /> : issue.status === 'In Progress' ? <Wrench className="h-3 w-3" /> : <Hourglass className="h-3 w-3" />}
                  {issue.status}
                </span>
                <span className="text-[10px] uppercase font-bold text-gray-400 border px-2 py-0.5 rounded border-gray-100">
                  {issue.category}
                </span>
              </div>

              {/* Body */}
              <div className="flex gap-3">
                {issue.photo && (
                  <img
                    src={issue.photo}
                    alt="Problem item"
                    className="h-16 w-16 md:h-20 md:w-20 object-cover rounded-lg flex-shrink-0"
                  />
                )}
                <div>
                  <h4 className="font-bold text-gray-800 leading-tight text-base">{issue.title}</h4>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">{issue.description}</p>
                  <p className="flex items-center text-[11px] text-gray-400 mt-2 gap-1 font-medium">
                    <Pin className="h-3.5 w-3.5 text-emerald-600" /> {issue.location}
                  </p>
                </div>
              </div>

              {/* Work log / Updates */}
              <div className="bg-gray-50 rounded-lg p-2.5 space-y-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Work Progress log</p>
                {issue.updates.map((up) => (
                  <div key={up.id} className="text-xs text-gray-600 border-l-2 border-emerald-400 pl-2 py-1">
                    <span className="font-semibold text-gray-800 mr-2 border-b border-gray-200 pb-0.5">{up.status}</span>
                    <span className="text-gray-500">{up.comment}</span>
                    <span className="block text-[9px] text-gray-400 mt-1">{new Date(up.timestamp).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Panel Interaction */}
            {currentUser.role === 'official' && issue.status !== 'Resolved' && (
              <div className="border-t border-gray-100 pt-3">
                {selectedIssueId === issue.id ? (
                  <div className="space-y-2 mt-2">
                    <div className="flex gap-2">
                      <select
                        value={statusToAssign}
                        onChange={(e) => setStatusToAssign(e.target.value as IssueStatus)}
                        className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 cursor-pointer bg-white"
                      >
                        <option value="Assigned">Assigned</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                      <input
                        type="text"
                        placeholder="Log notes (e.g. team dispatched)"
                        value={statusComment}
                        onChange={(e) => setStatusComment(e.target.value)}
                        className="flex-1 text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 focus:border-indigo-500"
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setSelectedIssueId(null)}
                        className="text-xs font-semibold text-gray-400 px-2 py-1"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(issue.id)}
                        className="text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 rounded-md flex items-center gap-1 shadow"
                      >
                        <ClipboardCheck className="h-3 w-3" /> Record Update
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => { setSelectedIssueId(issue.id); setStatusToAssign(issue.status === 'Pending' ? 'Assigned' : 'Resolved'); }}
                    className="w-full text-center text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-200 py-2 rounded-lg hover:bg-indigo-100 flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" /> Manage Official Escalation
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
export default IssueReporter;
