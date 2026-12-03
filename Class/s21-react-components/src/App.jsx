import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SAMPLE_INITIATIVES } from './data/initiatives';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';

export default function App() {
  const [initiatives, setInitiatives] = useState(SAMPLE_INITIATIVES);

  const handleVote = (id) => {
    setInitiatives((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, votes: item.votes + 1 } : item
      )
    );
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <Routes>
          <Route 
            path="/" 
            element={<HomePage initiatives={initiatives} onVote={handleVote} />} 
          />
          <Route 
            path="/project/:id" 
            element={<ProjectDetailPage initiatives={initiatives} onVote={handleVote} />} 
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}