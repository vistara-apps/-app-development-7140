import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { Dashboard } from './pages/Dashboard';
import { CreateToken } from './pages/CreateToken';
import { DistributeTokens } from './pages/DistributeTokens';
import { Staking } from './pages/Staking';
import { Projects } from './pages/Projects';

function App() {
  return (
    <Router>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create-token" element={<CreateToken />} />
          <Route path="/distribute" element={<DistributeTokens />} />
          <Route path="/staking" element={<Staking />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </AppShell>
    </Router>
  );
}

export default App;