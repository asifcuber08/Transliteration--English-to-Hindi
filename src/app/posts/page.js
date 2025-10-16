'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { transliterate } from '@/lib/transliterate';
import HindiKeyboard from '../components/HindiKeyboard';

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editMode, setEditMode] = useState('english'); // 'english' or 'hindi'
  const [editEnglish, setEditEnglish] = useState('');
  const [editHindi, setEditHindi] = useState('');
  const [message, setMessage] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEnglish, setNewEnglish] = useState('');
  const [newHindi, setNewHindi] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/posts');
      const data = await response.json();
      if (data.success) {
        setPosts(data.data);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      setMessage('Error loading posts');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this post?')) return;

    try {
      const response = await fetch(`/api/posts/${id}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      if (data.success) {
        setPosts(posts.filter((post) => post._id !== id));
        setMessage('Post deleted successfully!');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      setMessage('Error deleting post');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const startEdit = (post) => {
    setEditingId(post._id);
    setEditEnglish(post.englishText);
    setEditHindi(post.hindiText);
    setEditMode('english');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditEnglish('');
    setEditHindi('');
    setEditMode('english');
  };

  const handleEditEnglishChange = (text) => {
    setEditEnglish(text);
    setEditHindi(transliterate(text));
  };

  const handleEditHindiChange = (text) => {
    setEditHindi(text);
    // Don't change English text when editing Hindi
  };

  const handleHindiKeyPress = (key) => {
    setEditHindi(editHindi + key);
  };

  const handleHindiBackspace = () => {
    setEditHindi(editHindi.slice(0, -1));
  };

  const handleHindiSpace = () => {
    setEditHindi(editHindi + ' ');
  };

  const handleUpdate = async (id) => {
    try {
      const response = await fetch(`/api/posts/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          englishText: editEnglish,
          hindiText: editHindi,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setPosts(
          posts.map((post) =>
            post._id === id ? data.data : post
          )
        );
        setEditingId(null);
        setEditMode('english');
        setMessage('Post updated successfully!');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      setMessage('Error updating post');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleNewInputChange = (text) => {
    setNewEnglish(text);
    setNewHindi(transliterate(text));
  };

  const handleAddPost = async () => {
    if (!newEnglish.trim() || !newHindi.trim()) {
      setMessage('Please enter some text!');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          englishText: newEnglish,
          hindiText: newHindi,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setPosts([data.data, ...posts]);
        setNewEnglish('');
        setNewHindi('');
        setShowAddForm(false);
        setMessage('Post added successfully!');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      setMessage('Error adding post');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-2xl font-semibold text-gray-700">Loading posts...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                All Posts
              </h1>
              <p className="text-gray-600">
                Manage your transliterated posts
              </p>
            </div>
            <button
              onClick={() => router.push('/')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
            >
              ← Back to Home
            </button>
          </div>

          {/* Message */}
          {message && (
            <div className={`mb-6 p-4 rounded-lg ${
              message.includes('Error')
                ? 'bg-red-100 text-red-700'
                : 'bg-green-100 text-green-700'
            }`}>
              {message}
            </div>
          )}

          {/* Add New Post Button */}
          <div className="mb-6">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105"
            >
              {showAddForm ? '✕ Cancel' : '+ Add New Post'}
            </button>
          </div>

          {/* Add New Post Form */}
          {showAddForm && (
            <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Create New Post
              </h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  English Text
                </label>
                <textarea
                  value={newEnglish}
                  onChange={(e) => handleNewInputChange(e.target.value)}
                  spellCheck="false"
                  placeholder="Type in English..."
                  className="w-full h-24 p-3 border-2 text-gray-800 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none resize-none"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hindi Text (Auto-generated)
                </label>
                <div className="w-full h-24 p-3 bg-gray-50 border-2 border-gray-200 rounded-lg overflow-y-auto">
                  <p className="text-xl text-gray-800" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                    {newHindi || 'Hindi text will appear here...'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleAddPost}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition duration-200"
              >
                Add Post
              </button>
            </div>
          )}

          {/* Posts Count */}
          <div className="mb-4 text-gray-600">
            Total Posts: <span className="font-semibold">{posts.length}</span>
          </div>

          {/* Posts List */}
          {posts.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-md p-12 text-center">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                No posts yet!
              </h3>
              <p className="text-gray-600 mb-6">
                Create your first transliterated post to get started.
              </p>
              <button
                onClick={() => router.push('/')}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200"
              >
                Create First Post
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <div
                  key={post._id}
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-200"
                >
                  {editingId === post._id ? (
                    // Edit Mode
                    <div>
                      {/* Edit Mode Tabs */}
                      <div className="flex gap-2 mb-4">
                        <button
                          onClick={() => setEditMode('english')}
                          className={`flex-1 py-2 px-4 rounded-lg font-semibold transition duration-200 ${
                            editMode === 'english'
                              ? 'bg-indigo-600 text-white'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          📝 Edit
                        </button>
                        <button
                          onClick={() => setEditMode('hindi')}
                          className={`flex-1 py-2 px-4 rounded-lg font-semibold transition duration-200 ${
                            editMode === 'hindi'
                              ? 'bg-indigo-600 text-white'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          🔤 Edit Only Hindi
                        </button>
                      </div>

                      {editMode === 'english' ? (
                        // English Edit Mode
                        <div>
                          <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Edit English Text
                            </label>
                            <textarea
                              value={editEnglish}
                              onChange={(e) => handleEditEnglishChange(e.target.value)}
                              spellCheck="false"
                              className="w-full h-24 p-3 border-2 text-gray-800 border-indigo-300 rounded-lg focus:border-indigo-500 focus:outline-none resize-none"
                            />
                          </div>
                          <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Hindi Text (Auto-updated)
                            </label>
                            <div className="w-full h-24 p-3 bg-indigo-50 border-2 border-indigo-200 rounded-lg overflow-y-auto">
                              <p className="text-xl text-gray-800" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                                {editHindi}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        // Hindi Edit Mode
                        <div>
                          <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              English Text (Read-only)
                            </label>
                            <div className="w-full p-3 bg-gray-100 border-2 border-gray-300 rounded-lg">
                              <p className="text-gray-600">{editEnglish}</p>
                            </div>
                          </div>
                          <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Edit Hindi Text Manually
                            </label>
                            <textarea
                              value={editHindi}
                              onChange={(e) => handleEditHindiChange(e.target.value)}
                              spellCheck="false"
                              className="w-full h-32 p-3 border-2 text-gray-800 border-indigo-300 rounded-lg focus:border-indigo-500 focus:outline-none resize-none text-xl"
                              style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}
                            />
                          </div>
                          
                          {/* Hindi Keyboard */}
                          <HindiKeyboard
                            onKeyPress={handleHindiKeyPress}
                            onBackspace={handleHindiBackspace}
                            onSpace={handleHindiSpace}
                          />
                        </div>
                      )}

                      <div className="flex gap-3 mt-4">
                        <button
                          onClick={() => handleUpdate(post._id)}
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                        >
                          ✓ Save Changes
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                        >
                          ✕ Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    // View Mode
                    <div>
                      <div className="mb-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-sm font-medium text-gray-500">
                            English Text:
                          </h3>
                          <span className="text-xs text-gray-400">
                            {new Date(post.createdAt).toLocaleDateString('en-IN', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        <p className="text-lg text-gray-800">
                          {post.englishText}
                        </p>
                      </div>
                      <div className="mb-4 pb-4 border-b border-gray-200">
                        <h3 className="text-sm font-medium text-gray-500 mb-2">
                          Hindi Text:
                        </h3>
                        <p 
                          className="text-2xl text-indigo-900" 
                          style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}
                        >
                          {post.hindiText}
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <button
                          onClick={() => startEdit(post)}
                          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                        >
                          ✎ Edit
                        </button>
                        <button
                          onClick={() => handleDelete(post._id)}
                          className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                        >
                          🗑 Delete
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}