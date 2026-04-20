import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard/Dashboard';
import Subjects from './pages/Subjects/Subjects';
import Tasks from './pages/Tasks/Tasks';
import Revision from './pages/Revision/Revision';
import AITools from './pages/AITools/AITools';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/revision" element={<Revision />} />
        <Route path="/ai-tools" element={<AITools />} />
      </Routes>
    </Layout>
  );
}

export default App;
