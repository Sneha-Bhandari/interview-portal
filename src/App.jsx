import { Route, Routes } from 'react-router-dom';
import Layout from './components/Hoc/Layout';
import Dashboard from './components/pages/Dashboard';
import AgentList from './components/Page Component/Agent/AgentList';

import OfficerList from './components/Page Component/Officer/OfficerList';

import AgentForm from './components/Page Component/Agent/agentForm';


function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />

         <Route path="/officer-view" element={<OfficerList />} />
        <Route path="/agent-view" element={<AgentList />} />
        <Route path="/agent-view/add" element={<AgentForm />} />
        <Route path="/agent-view/edit/:id" element={<AgentForm />} />
      </Route>
    </Routes>
  );
}

export default App;