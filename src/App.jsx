
import StaffList from './components/Page Component/Staff/StaffList';
import StaffAgentForm from './components/Page Component/Staff/StaffAgentForm';
import { Route, Routes, Navigate } from "react-router-dom";
import Layout from "./components/Hoc/Layout";
import Dashboard from "./components/pages/Dashboard";
import AgentList from "./components/Page Component/Agent/AgentList";
import Login from "./components/pages/login";
import ProtectedRoute from "./components/Hoc/ProtectedRoute";
import AgentView from './components/Page Component/Agent/AgentView';
import AgentForm from './components/Page Component/Agent/AgentForm';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>

          <Route path="/" element={<Dashboard />} />
            
          <Route path="/agent-view" element={<AgentList />} />
          <Route path="/agent-view/add" element={<AgentForm />} />
          <Route path="/agent-view/edit/:id" element={<AgentForm />} />
          <Route path="/agent-view/view/:id" element={<AgentView />} />
             
         <Route path="/staff" element={<StaffList />} />
         <Route path="/staff/agent/add" element={<StaffAgentForm />} />
         <Route path="/staff/agent/edit/:id" element={<StaffAgentForm />} />

        </Route>
      </Route>

      {/* <Route path="*" element={<Navigate to="/" replace />} /> */}

    </Routes>
  );
}

export default App;
