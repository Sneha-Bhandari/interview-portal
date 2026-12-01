import { Route, Routes } from 'react-router-dom';
import Layout from './components/Hoc/Layout';
import Dashboard from './components/pages/Dashboard';
import AgentList from './components/Page Component/Agent/AgentList';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
         <Route path="/agent-view" element={<AgentList />} />
      </Route>
    </Routes>
  );
}

export default App;