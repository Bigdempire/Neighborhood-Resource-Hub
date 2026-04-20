import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Heart, MessageSquare, Plus, Send, Megaphone, Tag, Clock } from 'lucide-react';

export const NewsFeed: React.FC = () => {
  const { posts, addPost, likePost, addComment, currentUser } = useAppContext();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<'Safety' | 'Events' | 'Environment' | 'General' | 'Alerts'>('General');
  const [commentContents, setCommentContents] = useState<{ [key: string]: string }>({});

  const categories: string[] = ['All', 'Safety', 'Events', 'Environment', 'General', 'Alerts'];

  const filteredPosts = activeCategory === 'All'
    ? posts
    : posts.filter(p => p.category === activeCategory);

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    addPost(title, content, category);
    setTitle('');
    setContent('');
    setCategory('General');
    setShowAddForm(false);
  };

  const handleCommentSubmit = (postId: string) => {
    const commentText = commentContents[postId];
    if (!commentText || !commentText.trim()) return;
    addComment(postId, commentText);
    setCommentContents({ ...commentContents, [postId]: '' });
  };

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Local News & Bulletins</h2>
          <p className="text-sm text-gray-500">Read what is going on locally and share updates with neighbors.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center space-x-1 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm px-4 py-2 rounded-xl transition duration-150 shadow-sm"
        >
          <Plus className="h-4 w-4" />
          <span>New Post</span>
        </button>
      </div>

      {/* Categories slider */}
      <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition duration-150 cursor-pointer ${
              activeCategory === cat
                ? 'bg-emerald-600 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Post creation form */}
      {showAddForm && (
        <form onSubmit={handleSubmitPost} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm space-y-4 animate-fade-in">
          <div className="border-b border-gray-100 pb-2 flex items-center gap-2 text-emerald-600 font-semibold text-sm">
            <Megaphone className="h-4 w-4" /> Start a conversation
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Post Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What is happening in Oakwood?"
                className="w-full text-sm border border-gray-200 rounded-lg p-2.5 focus:border-emerald-500 focus:ring-emerald-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Topic Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full text-sm border border-gray-200 rounded-lg p-2.5 focus:border-emerald-500 focus:ring-emerald-500 bg-white cursor-pointer"
              >
                <option value="General">General</option>
                <option value="Safety">Safety</option>
                <option value="Events">Events</option>
                <option value="Environment">Environment</option>
                <option value="Alerts">Alerts</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Content details</label>
            <textarea
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Provide simple context, guidelines or inquiries..."
              className="w-full text-sm border border-gray-200 rounded-lg p-2.5 focus:border-emerald-500 focus:ring-emerald-500"
              required
            />
          </div>
          <div className="flex justify-end gap-2">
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
              Post Announcement
            </button>
          </div>
        </form>
      )}

      {/* Render Posts */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-200 text-gray-400">
            No posts listed under this section. Create something insightful!
          </div>
        ) : (
          filteredPosts.map((post) => (
            <div key={post.id} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm space-y-4">
              {/* Header */}
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-3">
                  <img src={post.author.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm">{post.author.name}</h4>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold tracking-wide ${
                        post.author.role === 'official' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' : 'bg-gray-50 text-gray-600'
                      }`}>
                        {post.author.role.toUpperCase()}
                      </span>
                      <span>•</span>
                      <Clock className="h-3 w-3 inline" />
                      <span>{new Date(post.timestamp).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <span className="flex items-center gap-1 bg-gray-50 text-gray-600 text-xs px-2.5 py-1 rounded-full font-medium border border-gray-200/50">
                  <Tag className="h-3 w-3 text-emerald-600" /> {post.category}
                </span>
              </div>

              {/* Main Text */}
              <div className="space-y-1">
                <h3 className="font-bold text-gray-900 text-lg">{post.title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{post.content}</p>
              </div>

              {/* Reactions */}
              <div className="flex items-center space-x-4 border-y border-gray-50 py-2.5 text-sm">
                <button
                  onClick={() => likePost(post.id)}
                  className={`flex items-center gap-1.5 font-medium cursor-pointer transition ${
                    post.likedBy.includes(currentUser.id) ? 'text-rose-600' : 'text-gray-500 hover:text-rose-500'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${post.likedBy.includes(currentUser.id) ? 'fill-current' : ''}`} />
                  <span>{post.likes}</span>
                </button>
                <div className="flex items-center gap-1.5 text-gray-500">
                  <MessageSquare className="h-4 w-4" />
                  <span>{post.comments.length} Comments</span>
                </div>
              </div>

              {/* Comments Feed */}
              {post.comments.length > 0 && (
                <div className="bg-gray-50/70 p-3 rounded-lg space-y-3">
                  {post.comments.map((comm) => (
                    <div key={comm.id} className="flex items-start space-x-2">
                      <img src={comm.authorAvatar} alt="" className="h-6 w-6 rounded-full object-cover" />
                      <div className="bg-white p-2.5 rounded-lg border border-gray-100 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-gray-800">{comm.authorName}</span>
                          <span className="text-[10px] text-gray-400 font-light">{new Date(comm.timestamp).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}</span>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">{comm.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply Field */}
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  placeholder="Type a thoughtful reply..."
                  value={commentContents[post.id] || ''}
                  onChange={(e) => setCommentContents({ ...commentContents, [post.id]: e.target.value })}
                  className="flex-1 text-xs border border-gray-200 rounded-xl p-2.5 focus:border-emerald-500 focus:ring-emerald-500"
                />
                <button
                  onClick={() => handleCommentSubmit(post.id)}
                  className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow transition"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
