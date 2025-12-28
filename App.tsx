import React, { createContext, useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Profile from './pages/Profile';
import { MediaItem, DocumentFile, BlogPost, Comment } from './types';

// App Context Definition
interface AppContextType {
  galleryItems: MediaItem[];
  addGalleryItem: (item: MediaItem) => void;
  documents: DocumentFile[];
  addDocument: (doc: DocumentFile) => void;
  removeDocument: (id: string) => void;
  blogPosts: BlogPost[];
  addBlogPost: (post: BlogPost) => void;
  addComment: (postId: string, comment: Comment) => void;
}

export const AppContext = createContext<AppContextType>({
  galleryItems: [],
  addGalleryItem: () => {},
  documents: [],
  addDocument: () => {},
  removeDocument: () => {},
  blogPosts: [],
  addBlogPost: () => {},
  addComment: () => {},
});

const App: React.FC = () => {
  // State for Gallery Media
  const [galleryItems, setGalleryItems] = useState<MediaItem[]>([
    {
      id: 'default-1',
      type: 'image',
      url: 'https://picsum.photos/id/101/800/800',
      title: 'Architectural Wonder'
    },
    {
        id: 'default-2',
        type: 'image',
        url: 'https://picsum.photos/id/200/800/800',
        title: 'Natural Bliss'
    },
    {
        id: 'default-3',
        type: 'image',
        url: 'https://picsum.photos/id/301/800/800',
        title: 'Urban Life'
    }
  ]);

  // State for PDF Documents
  const [documents, setDocuments] = useState<DocumentFile[]>([
      {
          id: 'doc-1',
          name: 'Portfolio_Overview.pdf',
          url: '#', // Placeholder
          size: '1.2 MB',
          uploadDate: '10/24/2023'
      }
  ]);

  // State for Blog Posts
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([
    {
      id: '1',
      title: 'The Art of Minimalist Photography',
      date: 'October 15, 2023',
      category: 'Photography',
      excerpt: 'Discover how less can be more when framing your shots. We explore techniques to declutter your composition.',
      content: 'Minimalism in photography is about stripping away the unnecessary components of a scene to let the main subject shine. It challenges us to see the world differently, focusing on lines, geometry, and negative space. When practicing minimalist photography, try to find a single point of interest and place it against a simple background. The sky, a wall, or a body of water often works perfectly.',
      imageUrl: 'https://picsum.photos/seed/1/600/400',
      comments: [
        { id: 'c1', author: 'Jane Doe', text: 'Great tips! I love the concept of negative space.', date: 'Oct 16, 2023' }
      ]
    },
    {
      id: '2',
      title: 'Top 5 Tools for Videographers in 2024',
      date: 'November 2, 2023',
      category: 'Videography',
      excerpt: 'A comprehensive guide to the essential gear every aspiring videographer needs in their bag.',
      content: 'Choosing the right gear can be daunting. From stabilizing gimbals to ND filters, here are the top 5 tools that will elevate your video production quality immediately...',
      imageUrl: 'https://picsum.photos/seed/2/600/400',
      comments: []
    },
    {
      id: '3',
      title: 'Managing Digital Assets Effectively',
      date: 'December 10, 2023',
      category: 'Productivity',
      excerpt: 'Learn how to organize your digital life, from PDF archives to cloud storage solutions.',
      content: 'Organization is key to a smooth workflow. Using standardized naming conventions and dedicated cloud storage can save you hours of searching for that one specific file...',
      imageUrl: 'https://picsum.photos/seed/3/600/400',
      comments: []
    }
  ]);

  const addGalleryItem = (item: MediaItem) => {
    setGalleryItems(prev => [item, ...prev]);
  };

  const addDocument = (doc: DocumentFile) => {
    setDocuments(prev => [doc, ...prev]);
  };

  const removeDocument = (id: string) => {
      setDocuments(prev => prev.filter(d => d.id !== id));
  };

  const addBlogPost = (post: BlogPost) => {
    setBlogPosts(prev => [post, ...prev]);
  };

  const addComment = (postId: string, comment: Comment) => {
    setBlogPosts(prevPosts => 
      prevPosts.map(post => 
        post.id === postId 
          ? { ...post, comments: [...post.comments, comment] }
          : post
      )
    );
  };

  return (
    <AppContext.Provider value={{ 
      galleryItems, 
      addGalleryItem, 
      documents, 
      addDocument, 
      removeDocument,
      blogPosts,
      addBlogPost,
      addComment
    }}>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navigation />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppContext.Provider>
  );
};

export default App;