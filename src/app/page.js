'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { transliterate } from '@/lib/transliterate';

export default function Home() {
  const [englishText, setEnglishText] = useState('');
  const [hindiText, setHindiText] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleInputChange = (e) => {
    const text = e.target.value;
    setEnglishText(text);
    setHindiText(transliterate(text));
  };

  const handleSave = async () => {
    if (!englishText.trim() || !hindiText.trim()) {
      setMessage('Please enter some text first!');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          englishText,
          hindiText,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setMessage('Post saved successfully!');
        setEnglishText('');
        setHindiText('');
        setTimeout(() => {
          router.push('/posts');
        }, 1000);
      } else {
        setMessage('Error saving post: ' + data.error);
      }
    } catch (error) {
      setMessage('Error: ' + error.message);
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              English to Hindi Transliterator
            </h1>
            <p className="text-gray-600">
              Type in English and see it convert to Hindi script instantly!
            </p>
          </div>

          {/* Message */}
          {message && (
            <div className={`mb-4 p-4 rounded-lg ${
              message.includes('Error') 
                ? 'bg-red-100 text-red-700' 
                : 'bg-green-100 text-green-700'
            }`}>
              {message}
            </div>
          )}

          {/* Input Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <div className="mb-6">
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                Type in English (Romanized Hindi)
              </label>
              <textarea
                value={englishText}
                onChange={handleInputChange}
                spellCheck="false"
                placeholder="Example: Kya kar rahe ho"
                className="w-full h-32 p-4 border-2 text-gray-800 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none text-lg resize-none"
              />
              <p className="text-sm text-gray-500 mt-2">
                Try typing: &quot;namaste&quot;, &quot;kya hal hai&quot;, &quot;mujhe khana chahiye&quot;
              </p>
            </div>

            <div className="mb-6">
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                Hindi Output (Devanagari Script)
              </label>
              <div className="w-full h-32 p-4 bg-gray-50 border-2 border-gray-200 rounded-lg overflow-y-auto">
                <p className="text-2xl text-gray-800" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                  {hindiText || 'Hindi text will appear here...'}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleSave}
                disabled={loading || !englishText.trim()}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed"
              >
                {loading ? 'Saving...' : 'Save Post'}
              </button>
              <button
                onClick={() => router.push('/posts')}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105"
              >
                View All Posts
              </button>
            </div>
          </div>

          {/* Info Card */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              💡 How to use:
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Type English words using Roman script (like &quot;namaste&quot;)</li>
              <li>• Watch it convert to Hindi script in real-time</li>
              <li>• Click &quot;Save Post&quot; to store it in the database</li>
              <li>• View, edit, or delete your posts anytime</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}