import React, { useContext, useState, useRef } from 'react';
import { AppContext } from '../App';
import { Calendar, User, Plus, Image as ImageIcon, X, MessageCircle, Send } from 'lucide-react';
import { BlogPost, Comment } from '../types';

// Sub-component for individual Post Card to manage its own "show comments" state
const BlogPostCard: React.FC<{ post: BlogPost }> = ({ post }) => {
  const { addComment } = useContext(AppContext);
  const [showComments, setShowComments] = useState(false);
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      author: commentName,
      text: commentText,
      date: new Date().toLocaleDateString()
    };

    addComment(post.id, newComment);
    setCommentName('');
    setCommentText('');
  };

  return (
    <div className="flex flex-col rounded-lg shadow-lg overflow-hidden transition-all bg-white border border-gray-100">
      <div className="flex-shrink-0 relative">
        <img 
            className="h-48 w-full object-cover" 
            src={post.imageUrl || `https://picsum.photos/seed/${post.id}/600/400`} 
            alt={post.title} 
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-accent shadow-sm">
            {post.category}
        </div>
      </div>
      <div className="flex-1 p-6 flex flex-col justify-between">
        <div className="flex-1">
          <div className="block">
            <h3 className="text-xl font-bold text-gray-900 line-clamp-2 hover:text-accent transition-colors">
                {post.title}
            </h3>
            <p className="mt-3 text-base text-gray-500">
              {post.excerpt}
            </p>
            {/* Optional: Show full content button logic could go here */}
          </div>
        </div>
        
        {/* Author & Meta */}
        <div className="mt-6 flex items-center border-t border-gray-100 pt-4 mb-4">
           <div className="flex-shrink-0">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                <User className="h-5 w-5 text-accent"/>
              </div>
           </div>
           <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">Akhlaque Admin</p>
              <div className="flex space-x-1 text-sm text-gray-500">
                <Calendar className="h-4 w-4"/>
                <time dateTime={post.date}>{post.date}</time>
              </div>
           </div>
        </div>

        {/* Comment Section Toggle */}
        <div>
          <button 
            onClick={() => setShowComments(!showComments)}
            className="flex items-center text-gray-500 hover:text-accent transition-colors text-sm font-medium"
          >
            <MessageCircle className="h-5 w-5 mr-1.5" />
            {post.comments.length} {post.comments.length === 1 ? 'Reply' : 'Replies'}
          </button>
        </div>

        {/* Expanded Comment Section */}
        {showComments && (
          <div className="mt-4 pt-4 border-t border-gray-100 bg-gray-50 -mx-6 -mb-6 p-6">
            <h4 className="text-sm font-bold text-gray-900 mb-4">Comments</h4>
            
            {/* List existing comments */}
            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
              {post.comments.length > 0 ? (
                post.comments.map((comment) => (
                  <div key={comment.id} className="bg-white p-3 rounded-md shadow-sm border border-gray-200">
                    <div className="flex justify-between items-start">
                      <span className="font-semibold text-sm text-gray-900">{comment.author}</span>
                      <span className="text-xs text-gray-400">{comment.date}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{comment.text}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 italic">No replies yet. Be the first!</p>
              )}
            </div>

            {/* Add Reply Form */}
            <form onSubmit={handleCommentSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={commentName}
                onChange={(e) => setCommentName(e.target.value)}
                className="block w-full text-sm border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent p-2 border"
              />
              <textarea
                rows={2}
                placeholder="Write a reply..."
                required
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="block w-full text-sm border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent p-2 border"
              />
              <button
                type="submit"
                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-accent hover:bg-blue-600 focus:outline-none"
              >
                <Send className="h-3 w-3 mr-1.5" />
                Post Reply
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

const Blog: React.FC = () => {
  const { blogPosts, addBlogPost } = useContext(AppContext);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    excerpt: '',
    content: ''
  });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPost: BlogPost = {
      id: Date.now().toString(),
      title: formData.title,
      category: formData.category || 'General',
      excerpt: formData.excerpt,
      content: formData.content,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      imageUrl: selectedImage || `https://picsum.photos/seed/${Date.now()}/600/400`,
      comments: []
    };

    addBlogPost(newPost);
    
    // Reset form
    setFormData({ title: '', category: '', excerpt: '', content: '' });
    setSelectedImage(null);
    setIsCreating(false);
  };

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Latest from the Blog
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
            Insights, tutorials, and stories from the creative world.
          </p>
          
          <div className="mt-8">
            {!isCreating ? (
              <button
                onClick={() => setIsCreating(true)}
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-accent hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent transition-transform transform hover:-translate-y-1"
              >
                <Plus className="mr-2 h-5 w-5" />
                Create New Post
              </button>
            ) : (
              <button
                onClick={() => setIsCreating(false)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
              >
                <X className="mr-2 h-4 w-4" />
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* Create Post Form */}
        {isCreating && (
          <div className="mt-10 max-w-3xl mx-auto bg-gray-50 rounded-xl shadow-lg p-6 sm:p-10 border border-gray-200 animate-fade-in-down">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Write a New Story</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cover Image</label>
                <div 
                  className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md ${selectedImage ? 'border-accent bg-blue-50' : 'border-gray-300'}`}
                >
                  <div className="space-y-1 text-center">
                    {selectedImage ? (
                       <div className="relative">
                         <img src={selectedImage} alt="Preview" className="mx-auto h-48 object-cover rounded-md" />
                         <button 
                           type="button" 
                           onClick={() => setSelectedImage(null)}
                           className="absolute top-0 right-0 -mt-2 -mr-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                         >
                           <X className="h-4 w-4"/>
                         </button>
                       </div>
                    ) : (
                      <>
                        <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                        <div className="flex text-sm text-gray-600 justify-center">
                          <label
                            htmlFor="file-upload"
                            className="relative cursor-pointer bg-white rounded-md font-medium text-accent hover:text-blue-500 focus-within:outline-none"
                          >
                            <span>Upload a file</span>
                            <input 
                                id="file-upload" 
                                name="file-upload" 
                                type="file" 
                                className="sr-only" 
                                ref={fileInputRef}
                                accept="image/*"
                                onChange={handleImageUpload}
                            />
                          </label>
                          <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
                  <input
                    type="text"
                    name="title"
                    id="title"
                    required
                    value={formData.title}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-accent focus:border-accent sm:text-sm"
                    placeholder="Enter a captivating title"
                  />
                </div>

                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                  <input
                    type="text"
                    name="category"
                    id="category"
                    required
                    value={formData.category}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-accent focus:border-accent sm:text-sm"
                    placeholder="e.g. Photography"
                  />
                </div>
                
                 <div className="sm:col-span-2">
                  <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700">Short Excerpt</label>
                  <textarea
                    name="excerpt"
                    id="excerpt"
                    rows={2}
                    required
                    value={formData.excerpt}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-accent focus:border-accent sm:text-sm"
                    placeholder="A brief summary of your post..."
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content</label>
                  <textarea
                    name="content"
                    id="content"
                    rows={6}
                    required
                    value={formData.content}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-accent focus:border-accent sm:text-sm"
                    placeholder="Tell your story..."
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-accent hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
                >
                  Publish Post
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Blog Posts Grid */}
        <div className="mt-12 max-w-lg mx-auto grid gap-8 lg:grid-cols-3 lg:max-w-none">
          {blogPosts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;