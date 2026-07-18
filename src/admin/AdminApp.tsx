import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from './AdminLogin';
import AdminLayout from './AdminLayout';
import DashboardPage from './pages/DashboardPage';
import HeroPage from './pages/HeroPage';
import SkillsPage from './pages/SkillsPage';
import ExperiencePage from './pages/ExperiencePage';
import CertificationsPage from './pages/CertificationsPage';
import EducationPage from './pages/EducationPage';
import ArticlesPage from './pages/ArticlesPage';
import ContactPage from './pages/ContactPage';
import NavigationPage from './pages/NavigationPage';
import LayoutPage from './pages/LayoutPage';

export default function AdminApp() {
  const [token, setToken] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('admin_token');
    if (!stored) {
      setChecking(false);
      return;
    }

    fetch('/api/auth/verify', {
      headers: { Authorization: `Bearer ${stored}` },
    })
      .then(r => {
        if (r.ok) setToken(stored);
        else localStorage.removeItem('admin_token');
      })
      .catch(() => localStorage.removeItem('admin_token'))
      .finally(() => setChecking(false));
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <span className="w-8 h-8 border-2 border-gray-700 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!token) {
    return <AdminLogin onLogin={setToken} />;
  }

  return (
    <Routes>
      <Route element={<AdminLayout onLogout={() => setToken(null)} />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard"      element={<DashboardPage />} />
        <Route path="layout"         element={<LayoutPage />} />
        <Route path="hero"           element={<HeroPage />} />
        <Route path="skills"         element={<SkillsPage />} />
        <Route path="experience"     element={<ExperiencePage />} />
        <Route path="certifications" element={<CertificationsPage />} />
        <Route path="education"      element={<EducationPage />} />
        <Route path="articles"       element={<ArticlesPage />} />
        <Route path="contact"        element={<ContactPage />} />
        <Route path="navigation"     element={<NavigationPage />} />
      </Route>
    </Routes>
  );
}
