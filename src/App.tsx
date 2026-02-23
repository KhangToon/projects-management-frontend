import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<Projects />} />
          <Route path="tasks" element={<div className="glass-panel" style={{ padding: '20px' }}><h2>Tasks Page (Coming Soon)</h2></div>} />
          <Route path="settings" element={<div className="glass-panel" style={{ padding: '20px' }}><h2>Settings Page (Coming Soon)</h2></div>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
