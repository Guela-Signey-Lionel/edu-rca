
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Overview from './components/Overview';
import Exams from './components/Exams';
import Settings from './components/Settings';
import SchoolStudents from './components/SchoolStudents';
import SchoolTeachers from './components/SchoolTeachers';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<string>('overview');
  const [selectedSchoolId, setSelectedSchoolId] = useState<string>('');
  const [adminInfo, setAdminInfo] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Vérifier l'authentification
    const adminData = localStorage.getItem('edu_rca_admin');
    if (!adminData) {
      navigate('/admin/login');
      return;
    }
    setAdminInfo(JSON.parse(adminData));
    setIsLoading(false);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('edu_rca_admin');
    navigate('/admin/login');
  };

  const handleDataTypeSelect = (type: 'students' | 'teachers', schoolId: string) => {
    setSelectedSchoolId(schoolId);
    setActiveView(type === 'students' ? 'students' : 'teachers');
  };

  // Afficher un loader pendant la vérification
  if (isLoading || !adminInfo) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <i className="ri-loader-4-line text-4xl text-blue-900 animate-spin"></i>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  // Déterminer quel composant afficher
  const renderContent = () => {
    if (activeView === 'overview') return <Overview />;
    if (activeView === 'exams') return <Exams />;
    if (activeView === 'settings') return <Settings />;
    if (activeView === 'students' && selectedSchoolId) {
      return <SchoolStudents schoolId={selectedSchoolId} />;
    }
    if (activeView === 'teachers' && selectedSchoolId) {
      return <SchoolTeachers schoolId={selectedSchoolId} />;
    }

    return <Overview />;
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar 
        activeView={activeView} 
        onViewChange={setActiveView}
        onDataTypeSelect={handleDataTypeSelect}
      />
      
      <main className="flex-1 overflow-y-auto">
        <div className="pt-16 lg:pt-0">
          <Header adminInfo={adminInfo} onLogout={handleLogout} />
          
          <div className="p-4 lg:p-8">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}
