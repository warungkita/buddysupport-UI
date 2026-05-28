import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Background from './components/Background';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Blog from './components/Blog';
import Footer from './components/Footer';
import ProjectDetail from './components/ProjectDetail';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView, selectedProjectId]);

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    if (view !== 'projectDetail') {
      setSelectedProjectId(null);
    }
  };

  const handleProjectClick = (id: string) => {
    setSelectedProjectId(id);
    setCurrentView('projectDetail');
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent font-sans selection:bg-violet-200 selection:text-violet-900">
      <Background />
      <Navbar currentView={currentView} setCurrentView={handleViewChange} />

      <main className="flex-grow flex flex-col">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, filter: 'blur(8px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(8px)' }}
              transition={{ duration: 0.4 }}
              className="flex-grow"
            >
              <Hero setCurrentView={handleViewChange} />
            </motion.div>
          )}
          {currentView === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, filter: 'blur(8px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(8px)' }}
              transition={{ duration: 0.4 }}
              className="flex-grow"
            >
              <Gallery onProjectClick={handleProjectClick} />
            </motion.div>
          )}
          {currentView === 'projectDetail' && selectedProjectId && (
            <motion.div
              key="projectDetail"
              initial={{ opacity: 0, filter: 'blur(8px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(8px)' }}
              transition={{ duration: 0.4 }}
              className="flex-grow"
            >
              <ProjectDetail projectId={selectedProjectId} onBack={() => handleViewChange('gallery')} />
            </motion.div>
          )}
          {currentView === 'blog' && (
            <motion.div
              key="blog"
              initial={{ opacity: 0, filter: 'blur(8px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(8px)' }}
              transition={{ duration: 0.4 }}
              className="flex-grow"
            >
              <Blog />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
