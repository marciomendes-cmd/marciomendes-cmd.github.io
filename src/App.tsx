import { Routes, Route } from 'react-router-dom';
import PortfolioPage from './PortfolioPage';
import AdminApp from './admin/AdminApp';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="/admin/*" element={<AdminApp />} />
      </Routes>
      <Toaster richColors position="top-right" />
    </>
  );
}

export default App;
