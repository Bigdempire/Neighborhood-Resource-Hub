export type Role = 'resident' | 'official';

export interface UserProfile {
  id: string;
  name: string;
  role: Role;
  address: string;
  verified: boolean;
  followedTopics: string[];
  avatar: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  category: 'Safety' | 'Events' | 'Environment' | 'General' | 'Alerts';
  author: {
    name: string;
    avatar: string;
    role: Role;
  };
  timestamp: string;
  likes: number;
  likedBy: string[];
  comments: PostComment[];
}

export interface PostComment {
  id: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  timestamp: string;
}

export type IssueStatus = 'Pending' | 'Assigned' | 'In Progress' | 'Resolved';

export interface Issue {
  id: string;
  title: string;
  description: string;
  location: string;
  category: 'Roads & Infrastructure' | 'Utilities' | 'Sanitation' | 'Environment' | 'Public Safety';
  status: IssueStatus;
  reporter: {
    id: string;
    name: string;
  };
  assignedDept: string;
  timestamp: string;
  photo?: string;
  updates: IssueUpdate[];
}

export interface IssueUpdate {
  id: string;
  status: IssueStatus;
  comment: string;
  timestamp: string;
  author: string;
}

export interface CommunityService {
  id: string;
  name: string;
  type: 'Hospital' | 'Police' | 'Fire' | 'School' | 'Utilities' | 'Government';
  contact: string;
  address: string;
  directions: string;
  isOpen: boolean;
  hours: string;
  rating?: number;
}

export interface CommunityEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: 'Cleanup' | 'Meeting' | 'Festival' | 'Workshop';
  organizer: string;
  rsvps: string[]; // User IDs
  volunteers: string[]; // User IDs
}

export interface EmergencyAlert {
  id: string;
  title: string;
  message: string;
  severity: 'high' | 'medium' | 'low';
  timestamp: string;
  active: boolean;
}
