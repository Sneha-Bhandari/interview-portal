import { Route, Routes } from 'react-router-dom';
import Layout from './components/Hoc/Layout';
import AgentForm from './components/Page Component/Agent/AgentForm';
import Dashboard from './components/pages/Dashboard';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
         <Route path="/agent-view" element={<AgentForm />} />
      </Route>
    </Routes>
  );
}

export default App;