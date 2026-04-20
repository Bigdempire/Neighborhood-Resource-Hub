import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserProfile, Post, PostComment, Issue, IssueUpdate, CommunityService, CommunityEvent, EmergencyAlert } from '../types';
import confetti from 'canvas-confetti';

interface AppContextType {
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  posts: Post[];
  addPost: (title: string, content: string, category: Post['category']) => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  issues: Issue[];
  addIssue: (issue: Omit<Issue, 'id' | 'status' | 'updates' | 'timestamp' | 'reporter'>) => void;
  updateIssueStatus: (issueId: string, status: Issue['status'], comment: string) => void;
  events: CommunityEvent[];
  toggleRSVP: (eventId: string) => void;
  toggleVolunteer: (eventId: string) => void;
  services: CommunityService[];
  alerts: EmergencyAlert[];
  addAlert: (alert: Omit<EmergencyAlert, 'id' | 'timestamp' | 'active'>) => void;
  dismissAlert: (alertId: string) => void;
}

const defaultUser: UserProfile = {
  id: 'usr-101',
  name: 'Alex Johnson',
  role: 'resident',
  address: '42 Maple Street, Oakwood',
  verified: true,
  followedTopics: ['Safety', 'General'],
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
};

const initialPosts: Post[] = [
  {
    id: 'p1',
    title: 'Spring Community Cleanup This Saturday!',
    content: 'Join us at Oakwood Park from 9 AM to 1 PM. Bags, gloves, and refreshments will be provided! Let’s keep our green spaces beautiful.',
    category: 'Events',
    author: { name: 'Sarah Green', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', role: 'official' },
    timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
    likes: 24,
    likedBy: [],
    comments: [
      { id: 'c1', authorName: 'James Doe', authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', content: 'Count me in! Bringing gardening gloves.', timestamp: new Date(Date.now() - 3600000 * 2).toISOString() }
    ]
  },
  {
    id: 'p2',
    title: 'Neighborhood Watch Update - Patrol Routines',
    content: 'We are expanding the voluntary evening walks on Friday nights. If anyone wants to join the safety briefing, it starts at 7 PM at the Community Center.',
    category: 'Safety',
    author: { name: 'Officer Thompson', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80', role: 'official' },
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
    likes: 18,
    likedBy: [],
    comments: []
  }
];

const initialIssues: Issue[] = [
  {
    id: 'iss-1',
    title: 'Broken Streetlight at Maple & 5th',
    description: 'The streetlight outside 45 Maple St has been dark for three nights. Safety concern for evening commuters.',
    location: '45 Maple St, Oakwood',
    category: 'Roads & Infrastructure',
    status: 'Pending',
    reporter: { id: 'usr-202', name: 'Emily Davis' },
    assignedDept: 'Municipal Power & Lighting',
    timestamp: new Date(Date.now() - 3600000 * 48).toISOString(),
    photo: 'https://images.unsplash.com/photo-1542856391-010fb87dcfed?w=600&auto=format&fit=crop&q=80',
    updates: [{ id: 'up1', status: 'Pending', comment: 'Ticket created and sent to dispatch.', timestamp: new Date(Date.now() - 3600000 * 48).toISOString(), author: 'System Dispatch' }]
  },
  {
    id: 'iss-2',
    title: 'Water Pipe Leak on Elm Ave',
    description: 'Water bubbling up from under the sidewalk. Puddle is expanding rapidly near the bus station.',
    location: '102 Elm Ave',
    category: 'Utilities',
    status: 'In Progress',
    reporter: { id: 'usr-303', name: 'Robert Lee' },
    assignedDept: 'Water Works & Sanitation',
    timestamp: new Date(Date.now() - 3600000 * 12).toISOString(),
    photo: 'https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=600&auto=format&fit=crop&q=80',
    updates: [
      { id: 'up2', status: 'Pending', comment: 'Department notified.', timestamp: new Date(Date.now() - 3600000 * 12).toISOString(), author: 'System' },
      { id: 'up3', status: 'Assigned', comment: 'Field crew scheduled to inspect.', timestamp: new Date(Date.now() - 3600000 * 10).toISOString(), author: 'Water Works' },
      { id: 'up4', status: 'In Progress', comment: 'Crew on site isolating the line.', timestamp: new Date(Date.now() - 3600000 * 5).toISOString(), author: 'Water Works Foreman' }
    ]
  }
];

const initialServices: CommunityService[] = [
  { id: 's1', name: 'Oakwood General Hospital', type: 'Hospital', contact: '555-0192', address: '200 Health Way', directions: 'Take exit 14 off Highway 9', isOpen: true, hours: '24/7', rating: 4.5 },
  { id: 's2', name: 'Central Police Station - District 4', type: 'Police', contact: '555-0100', address: '12 Justice Plaza', directions: 'Downtown opposite City Hall', isOpen: true, hours: '24/7' },
  { id: 's3', name: 'Oakwood Public Library', type: 'Government', contact: '555-0155', address: '88 Knowledge St', directions: 'Beside the main square park', isOpen: false, hours: '09:00 AM - 06:00 PM', rating: 4.8 },
  { id: 's4', name: 'Maple Street Fire Station #3', type: 'Fire', contact: '555-0122', address: '405 Maple St', directions: 'Two blocks south of Elm intersection', isOpen: true, hours: '24/7' }
];

const initialEvents: CommunityEvent[] = [
  { id: 'e1', title: 'Oakwood Town Hall Meeting', description: 'Discussing budget allocations for neighborhood road resurfacing and municipal park upgrades.', date: '2026-06-15', time: '18:30', location: 'Civic Center Auditorium', category: 'Meeting', organizer: 'City Council', rsvps: [], volunteers: [] },
  { id: 'e2', title: 'Local Farmers Market Festival', description: 'Enjoy local produce, live music, and family activities. Free entry.', date: '2026-06-18', time: '10:00', location: 'Community Square', category: 'Festival', organizer: 'Local Traders Association', rsvps: [], volunteers: [] }
];

const initialAlerts: EmergencyAlert[] = [
  { id: 'a1', title: 'Precautionary Boil Water Notice', message: 'Due to routine maintenance on the main pipeline, residents on Elm Avenue are advised to boil water until further notice.', severity: 'medium', timestamp: new Date(Date.now() - 3600000).toISOString(), active: true },
  { id: 'a2', title: 'Severe Thunderstorm Warning', message: 'Heavy winds and possible flash floods expected tonight starting 8 PM. Secure outdoor equipment.', severity: 'high', timestamp: new Date(Date.now() - 1200000).toISOString(), active: true }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile>(defaultUser);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [issues, setIssues] = useState<Issue[]>(initialIssues);
  const [events, setEvents] = useState<CommunityEvent[]>(initialEvents);
  const [alerts, setAlerts] = useState<EmergencyAlert[]>(initialAlerts);

  const addPost = (title: string, content: string, category: Post['category']) => {
    const newPost: Post = {
      id: `p-${Date.now()}`,
      title,
      content,
      category,
      author: { name: currentUser.name, avatar: currentUser.avatar, role: currentUser.role },
      timestamp: new Date().toISOString(),
      likes: 0,
      likedBy: [],
      comments: []
    };
    setPosts([newPost, ...posts]);
  };

  const likePost = (postId: string) => {
    setPosts(posts.map(p => {
      if (p.id !== postId) return p;
      const isLiked = p.likedBy.includes(currentUser.id);
      return {
        ...p,
        likes: isLiked ? p.likes - 1 : p.likes + 1,
        likedBy: isLiked ? p.likedBy.filter(id => id !== currentUser.id) : [...p.likedBy, currentUser.id]
      };
    }));
  };

  const addComment = (postId: string, content: string) => {
    const newComment: PostComment = {
      id: `c-${Date.now()}`,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      content,
      timestamp: new Date().toISOString()
    };
    setPosts(posts.map(p => p.id === postId ? { ...p, comments: [...p.comments, newComment] } : p));
  };

  const addIssue = (issueData: Omit<Issue, 'id' | 'status' | 'updates' | 'timestamp' | 'reporter'>) => {
    const newIssue: Issue = {
      ...issueData,
      id: `iss-${Date.now()}`,
      status: 'Pending',
      reporter: { id: currentUser.id, name: currentUser.name },
      timestamp: new Date().toISOString(),
      updates: [
        { id: `up-${Date.now()}`, status: 'Pending', comment: 'Issue filed successfully. Municipal routing started.', timestamp: new Date().toISOString(), author: 'Automated Dispatch' }
      ]
    };
    setIssues([newIssue, ...issues]);
  };

  const updateIssueStatus = (issueId: string, status: Issue['status'], comment: string) => {
    setIssues(issues.map(issue => {
      if (issue.id !== issueId) return issue;

      const newUpdate: IssueUpdate = {
        id: `up-${Date.now()}`,
        status,
        comment,
        timestamp: new Date().toISOString(),
        author: currentUser.name
      };

      if (status === 'Resolved' && issue.status !== 'Resolved') {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.7 }
        });
      }

      return {
        ...issue,
        status,
        updates: [...issue.updates, newUpdate]
      };
    }));
  };

  const toggleRSVP = (eventId: string) => {
    setEvents(events.map(ev => {
      if (ev.id !== eventId) return ev;
      const isRSVP = ev.rsvps.includes(currentUser.id);
      return {
        ...ev,
        rsvps: isRSVP ? ev.rsvps.filter(id => id !== currentUser.id) : [...ev.rsvps, currentUser.id]
      };
    }));
  };

  const toggleVolunteer = (eventId: string) => {
    setEvents(events.map(ev => {
      if (ev.id !== eventId) return ev;
      const isVol = ev.volunteers.includes(currentUser.id);
      return {
        ...ev,
        volunteers: isVol ? ev.volunteers.filter(id => id !== currentUser.id) : [...ev.volunteers, currentUser.id]
      };
    }));
  };

  const addAlert = (alertData: Omit<EmergencyAlert, 'id' | 'timestamp' | 'active'>) => {
    const newAlert: EmergencyAlert = {
      ...alertData,
      id: `a-${Date.now()}`,
      timestamp: new Date().toISOString(),
      active: true
    };
    setAlerts([newAlert, ...alerts]);
  };

  const dismissAlert = (alertId: string) => {
    setAlerts(alerts.map(a => a.id === alertId ? { ...a, active: false } : a));
  };

  return (
    <AppContext.Provider value={{
      currentUser, setCurrentUser,
      posts, addPost, likePost, addComment,
      issues, addIssue, updateIssueStatus,
      events, toggleRSVP, toggleVolunteer,
      services: initialServices,
      alerts, addAlert, dismissAlert
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within an AppProvider');
  return context;
};
