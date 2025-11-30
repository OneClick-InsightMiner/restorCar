
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import CallAgent from './components/CallAgent';
import EmailAgent from './components/EmailAgent';
import Invoicing from './components/Invoicing';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import Planning from './components/Planning';
import Customers from './components/Customers';
import ServicesManager from './components/ServicesManager';
import CompanySettings from './components/CompanySettings';
import WorkshopDisplay from './components/WorkshopDisplay';
import LoginPage from './components/LoginPage';
import SuperAdminDashboard from './components/SuperAdminDashboard';
import SaasLandingPreview from './components/SaasLandingPreview';
import Accounting from './components/Accounting';
import { DataProvider, useData } from './context/DataContext';
import { Menu, Ghost, X } from 'lucide-react';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode, path: string }> = ({ children, path }) => {
    const { currentUser, rolePermissions } = useData();
    
    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    // Check permissions
    const userRolePerms = rolePermissions.find(rp => rp.role === currentUser.role);
    const pagePerm = userRolePerms?.permissions.find(p => p.page === path);

    if (pagePerm && !pagePerm.canView) {
        return <div className="p-8 text-center text-slate-500">Accès Non Autorisé ({currentUser.role})</div>;
    }

    return <>{children}</>;
};

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { currentUser, companyProfile, isGhostMode, exitGhostMode } = useData();
  
  const isPublicPage = location.pathname === '/landing' || location.pathname.startsWith('/promo/');
  const isWorkshopPage = location.pathname === '/workshop';
  const isLoginPage = location.pathname === '/login';
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (isPublicPage || isWorkshopPage || isLoginPage) {
      return <div className="w-full h-full">{children}</div>;
  }

  // Force login
  if (!currentUser) {
      return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans relative">
      {/* Ghost Mode Banner */}
      {isGhostMode && (
          <div className="fixed top-0 left-0 right-0 h-8 bg-purple-600 text-white z-50 flex items-center justify-center text-xs font-bold shadow-md">
              <Ghost className="w-3 h-3 mr-2" />
              MODE SPECTATEUR (GHOST) - Connecté en tant que: {currentUser.name}
              <button onClick={exitGhostMode} className="ml-4 bg-white/20 hover:bg-white/30 px-2 py-0.5 rounded flex items-center gap-1">
                  <X className="w-3 h-3" /> QUITTER
              </button>
          </div>
      )}

      {/* Mobile Header */}
      <div className={`md:hidden fixed top-0 left-0 right-0 bg-slate-900 text-white p-4 z-20 flex justify-between items-center shadow-md h-16 ${isGhostMode ? 'top-8' : ''}`}>
           <div className="font-bold text-lg tracking-tighter">
               {currentUser.role === 'SuperAdmin' ? 'SaaS Master' : 
                 <>{companyProfile.name.split(' ')[0]}<span className="text-red-600">{companyProfile.name.split(' ').slice(1).join(' ')}</span></>
               }
           </div>
           <button onClick={() => setIsSidebarOpen(true)} className="text-white focus:outline-none">
             <Menu className="w-6 h-6" />
           </button>
      </div>

      {/* Sidebar */}
      <div className={`${isGhostMode ? 'pt-8' : ''}`}>
        {isSidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setIsSidebarOpen(false)} />
        )}
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      </div>

      {/* Main Content */}
      <div className={`flex-1 flex flex-col min-h-screen w-full overflow-hidden ${isGhostMode ? 'pt-8' : ''}`}>
        <main className="flex-1 pt-16 md:pt-8 p-4 md:p-8 h-full overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

const AppRoutes: React.FC = () => {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/promo/:slug" element={<SaasLandingPreview />} />
            <Route path="/workshop" element={<WorkshopDisplay />} />
            
            <Route path="/" element={<ProtectedRoute path="/"><Dashboard /></ProtectedRoute>} />
            <Route path="/saas-admin" element={<ProtectedRoute path="/saas-admin"><SuperAdminDashboard /></ProtectedRoute>} />
            <Route path="/planning" element={<ProtectedRoute path="/planning"><Planning /></ProtectedRoute>} />
            <Route path="/customers" element={<ProtectedRoute path="/customers"><Customers /></ProtectedRoute>} />
            <Route path="/services" element={<ProtectedRoute path="/services"><ServicesManager /></ProtectedRoute>} />
            <Route path="/calls" element={<ProtectedRoute path="/calls"><CallAgent /></ProtectedRoute>} />
            <Route path="/emails" element={<ProtectedRoute path="/emails"><EmailAgent /></ProtectedRoute>} />
            <Route path="/invoicing" element={<ProtectedRoute path="/invoicing"><Invoicing /></ProtectedRoute>} />
            <Route path="/accounting" element={<ProtectedRoute path="/accounting"><Accounting /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute path="/settings"><CompanySettings /></ProtectedRoute>} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

const App: React.FC = () => {
  return (
    <DataProvider>
      <Router>
        <AppLayout>
          <AppRoutes />
        </AppLayout>
      </Router>
    </DataProvider>
  );
};

export default App;