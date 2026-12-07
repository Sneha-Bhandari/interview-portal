import { Route, Routes } from 'react-router-dom';
import Layout from './components/Hoc/Layout';
import Dashboard from './components/pages/Dashboard';
import AgentList from './components/Page Component/Agent/AgentList';
import AgentForm from './components/Page Component/Agent/agentForm';
import StaffList from './components/Page Component/Staff/StaffList';
import StaffAgentForm from './components/Page Component/Staff/StaffAgentForm';


function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />

        <Route path="/staff" element={<StaffList />} />
        <Route path="/staff/agent/add" element={<StaffAgentForm />} />
        <Route path="/staff/agent/edit/:id" element={<StaffAgentForm />} />

        <Route path="/agent-view" element={<AgentList />} />
        <Route path="/agent-view/add" element={<AgentForm />} />
        <Route path="/agent-view/edit/:id" element={<AgentForm />} />
      </Route>
    </Routes>
  );
}

export default App;