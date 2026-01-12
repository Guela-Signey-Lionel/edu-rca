import { useState, useEffect } from 'react';
import { mockSchools } from '../../../../mocks/schools-data';
import { mockStudents } from '../../../../mocks/students-data';
import { mockTeachers } from '../../../../mocks/teachers-data';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  onSchoolSelect?: (schoolId: string) => void;
  onDataTypeSelect?: (type: 'students' | 'teachers', schoolId: string) => void;
}

export default function Sidebar({ activeView, onViewChange, onSchoolSelect, onDataTypeSelect }: SidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [expandedRegion, setExpandedRegion] = useState<string | null>(null);
  const [expandedPrefecture, setExpandedPrefecture] = useState<string | null>(null);
  const [expandedCirconscription, setExpandedCirconscription] = useState<string | null>(null);
  const [expandedSchool, setExpandedSchool] = useState<string | null>(null);

  // Load mock data
  const [schools] = useState(mockSchools);
  const [students] = useState(mockStudents);
  const [teachers] = useState(mockTeachers);

  // Count students and teachers by school
  const getSchoolCounts = (schoolId: string) => {
    const studentCount = students.filter(s => s.schoolId === schoolId).length;
    const teacherCount = teachers.filter(t => t.schoolId === schoolId).length;
    return { studentCount, teacherCount };
  };

  // Get schools by circonscription
  const getSchoolsByCirconscription = (circonscriptionId: string) => {
    return schools.filter(school => school.circonscriptionId === circonscriptionId);
  };

  const regions = [
    {
      id: 'bas-oubangui',
      name: 'Bas-Oubangui',
      prefectures: [
        {
          id: 'bangui',
          name: 'Bangui',
          circonscriptions: [
            { id: 'bangui-1', name: 'Circonscription 1 - Arrondissements 1-5' },
            { id: 'bangui-2', name: 'Circonscription 2 - Arrondissements 6-10' }
          ]
        }
      ]
    },
    {
      id: 'plateaux',
      name: 'Plateaux',
      prefectures: [
        {
          id: 'ombella-mpoko',
          name: 'Ombella M\'poko',
          circonscriptions: [
            { id: 'ombella-1', name: 'Circonscription Bimbo-Damara' },
            { id: 'ombella-2', name: 'Circonscription Boali' }
          ]
        },
        {
          id: 'lobaye',
          name: 'Lobaye',
          circonscriptions: [
            { id: 'lobaye-1', name: 'Circonscription Mbaïki-Mongoumba' }
          ]
        }
      ]
    },
    {
      id: 'equateur',
      name: 'Équateur',
      prefectures: [
        {
          id: 'nana-mambere',
          name: 'Nana Mambéré',
          circonscriptions: [
            { id: 'nana-mambere-1', name: 'Circonscription Bouar-Baoro' }
          ]
        },
        {
          id: 'mambere-kadei',
          name: 'Mambéré Kadéï',
          circonscriptions: [
            { id: 'mambere-kadei-1', name: 'Circonscription Berbérati-Carnot' }
          ]
        },
        {
          id: 'sangha-mbaere',
          name: 'Sangha Mbaéré',
          circonscriptions: [
            { id: 'sangha-1', name: 'Circonscription Nola-Bayanga' }
          ]
        },
        {
          id: 'mambere',
          name: 'Mambéré',
          circonscriptions: [
            { id: 'mambere-1', name: 'Circonscription Gamboula' }
          ]
        }
      ]
    },
    {
      id: 'yade',
      name: 'Yadé',
      prefectures: [
        {
          id: 'ouham',
          name: 'Ouham',
          circonscriptions: [
            { id: 'ouham-1', name: 'Circonscription Bossangoa-Bouca' }
          ]
        },
        {
          id: 'ouham-pende',
          name: 'Ouham Pendé',
          circonscriptions: [
            { id: 'ouham-pende-1', name: 'Circonscription Bozoum' }
          ]
        },
        {
          id: 'lim-pende',
          name: 'Lim Pendé',
          circonscriptions: [
            { id: 'lim-pende-1', name: 'Circonscription Paoua' }
          ]
        },
        {
          id: 'ouham-fafa',
          name: 'Ouham Fafa',
          circonscriptions: [
            { id: 'ouham-fafa-1', name: 'Circonscription Kabo' }
          ]
        }
      ]
    },
    {
      id: 'kaga',
      name: 'Kaga',
      prefectures: [
        {
          id: 'nana-gribizi',
          name: 'Nana Gribizi',
          circonscriptions: [
            { id: 'nana-gribizi-1', name: 'Circonscription Kaga-Bandoro' }
          ]
        },
        {
          id: 'kemo',
          name: 'Kémo',
          circonscriptions: [
            { id: 'kemo-1', name: 'Circonscription Sibut-Dékoa' }
          ]
        },
        {
          id: 'ouaka',
          name: 'Ouaka',
          circonscriptions: [
            { id: 'ouaka-1', name: 'Circonscription Bambari-Grimari' }
          ]
        }
      ]
    },
    {
      id: 'fertit',
      name: 'Fertit',
      prefectures: [
        {
          id: 'vakaga',
          name: 'Vakaga',
          circonscriptions: [
            { id: 'vakaga-1', name: 'Circonscription Birao' }
          ]
        },
        {
          id: 'bamingui-bangoran',
          name: 'Bamingui-Bangoran',
          circonscriptions: [
            { id: 'bamingui-1', name: 'Circonscription Ndélé' }
          ]
        },
        {
          id: 'haute-kotto',
          name: 'Haute-Kotto',
          circonscriptions: [
            { id: 'haute-kotto-1', name: 'Circonscription Bria' }
          ]
        }
      ]
    },
    {
      id: 'haut-oubangui',
      name: 'Haut-Oubangui',
      prefectures: [
        {
          id: 'basse-kotto',
          name: 'Basse-Kotto',
          circonscriptions: [
            { id: 'basse-kotto-1', name: 'Circonscription Mobaye-Alindao' }
          ]
        },
        {
          id: 'mbomou',
          name: 'Mbomou',
          circonscriptions: [
            { id: 'mbomou-1', name: 'Circonscription Bangassou-Rafaï' }
          ]
        },
        {
          id: 'haut-mbomou',
          name: 'Haut-Mbomou',
          circonscriptions: [
            { id: 'haut-mbomou-1', name: 'Circonscription Obo-Djéma' }
          ]
        }
      ]
    }
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-20 left-4 z-50 bg-gray-800 text-white p-3 rounded-lg shadow-lg hover:bg-gray-700 transition-colors"
      >
        <i className={`${isMobileOpen ? 'ri-close-line' : 'ri-menu-line'} text-xl`}></i>
      </button>

      {/* Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen bg-gray-800 text-white transition-transform duration-300 z-40 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } w-72 flex flex-col`}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-700">
          <h2 className="text-lg sm:text-xl font-bold truncate">Dashboard Admin</h2>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-1">
          {/* Vue d'ensemble */}
          <button
            onClick={() => {
              onViewChange('overview');
              setIsMobileOpen(false);
            }}
            className={`w-full flex items-center space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg transition-colors text-sm ${
              activeView === 'overview'
                ? 'bg-teal-600 text-white'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            <i className="ri-dashboard-line text-base sm:text-lg"></i>
            <span className="truncate">Vue d'ensemble</span>
          </button>

          {/* Régions */}
          <div className="space-y-1">
            {regions.map((region) => (
              <div key={region.id}>
                <button
                  onClick={() => setExpandedRegion(expandedRegion === region.id ? null : region.id)}
                  className="w-full flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors text-sm"
                >
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <i className="ri-map-pin-line text-base sm:text-lg flex-shrink-0"></i>
                    <span className="truncate">{region.name}</span>
                  </div>
                  <i className={`ri-arrow-${expandedRegion === region.id ? 'down' : 'right'}-s-line text-base flex-shrink-0`}></i>
                </button>

                {/* Préfectures */}
                {expandedRegion === region.id && (
                  <div className="ml-4 sm:ml-6 mt-1 space-y-1">
                    {region.prefectures.map((prefecture) => (
                      <div key={prefecture.id}>
                        <button
                          onClick={() => setExpandedPrefecture(expandedPrefecture === prefecture.id ? null : prefecture.id)}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-700 transition-colors text-xs sm:text-sm"
                        >
                          <div className="flex items-center space-x-2 flex-1 min-w-0">
                            <i className="ri-building-line text-sm flex-shrink-0"></i>
                            <span className="truncate">{prefecture.name}</span>
                          </div>
                          <i className={`ri-arrow-${expandedPrefecture === prefecture.id ? 'down' : 'right'}-s-line text-sm flex-shrink-0`}></i>
                        </button>

                        {/* Circonscriptions */}
                        {expandedPrefecture === prefecture.id && (
                          <div className="ml-4 sm:ml-6 mt-1 space-y-1">
                            {prefecture.circonscriptions.map((circonscription) => {
                              const circonscriptionSchools = getSchoolsByCirconscription(circonscription.id);
                              return (
                                <div key={circonscription.id}>
                                  <button
                                    onClick={() => setExpandedCirconscription(expandedCirconscription === circonscription.id ? null : circonscription.id)}
                                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-700 transition-colors text-xs"
                                  >
                                    <div className="flex items-center space-x-2 flex-1 min-w-0">
                                      <i className="ri-community-line text-sm flex-shrink-0"></i>
                                      <span className="truncate text-xs">{circonscription.name}</span>
                                    </div>
                                    <i className={`ri-arrow-${expandedCirconscription === circonscription.id ? 'down' : 'right'}-s-line text-sm flex-shrink-0`}></i>
                                  </button>

                                  {/* Établissements */}
                                  {expandedCirconscription === circonscription.id && (
                                    <div className="ml-4 sm:ml-6 mt-1 space-y-1">
                                      {circonscriptionSchools.map((school) => {
                                        const { studentCount, teacherCount } = getSchoolCounts(school.id);
                                        return (
                                          <div key={school.id}>
                                            <button
                                              onClick={() => setExpandedSchool(expandedSchool === school.id ? null : school.id)}
                                              className="w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-gray-400 hover:bg-gray-700 transition-colors text-xs"
                                            >
                                              <div className="flex items-center space-x-2 flex-1 min-w-0">
                                                <i className="ri-school-line text-xs flex-shrink-0"></i>
                                                <span className="truncate text-xs">{school.name}</span>
                                              </div>
                                              <i className={`ri-arrow-${expandedSchool === school.id ? 'down' : 'right'}-s-line text-xs flex-shrink-0`}></i>
                                            </button>

                                            {/* Élèves et Enseignants */}
                                            {expandedSchool === school.id && (
                                              <div className="ml-4 mt-1 space-y-1">
                                                <button
                                                  onClick={() => {
                                                    onDataTypeSelect?.('students', school.id);
                                                    setIsMobileOpen(false);
                                                  }}
                                                  className="w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-gray-400 hover:bg-gray-700 transition-colors text-xs"
                                                >
                                                  <div className="flex items-center space-x-2">
                                                    <i className="ri-user-line text-xs"></i>
                                                    <span className="text-xs">Élèves</span>
                                                  </div>
                                                  <span className="text-xs bg-teal-600 px-2 py-0.5 rounded-full">{studentCount}</span>
                                                </button>
                                                <button
                                                  onClick={() => {
                                                    onDataTypeSelect?.('teachers', school.id);
                                                    setIsMobileOpen(false);
                                                  }}
                                                  className="w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-gray-400 hover:bg-gray-700 transition-colors text-xs"
                                                >
                                                  <div className="flex items-center space-x-2">
                                                    <i className="ri-user-star-line text-xs"></i>
                                                    <span className="text-xs">Enseignants</span>
                                                  </div>
                                                  <span className="text-xs bg-purple-600 px-2 py-0.5 rounded-full">{teacherCount}</span>
                                                </button>
                                              </div>
                                            )}
                                          </div>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Paramètres */}
          <button
            onClick={() => {
              onViewChange('settings');
              setIsMobileOpen(false);
            }}
            className={`w-full flex items-center space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg transition-colors text-sm ${
              activeView === 'settings'
                ? 'bg-teal-600 text-white'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            <i className="ri-settings-3-line text-base sm:text-lg"></i>
            <span className="truncate">Paramètres</span>
          </button>
        </nav>

        {/* Footer */}
        <div className="p-3 sm:p-4 border-t border-gray-700">
          <button className="w-full flex items-center space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors text-sm">
            <i className="ri-logout-box-line text-base sm:text-lg"></i>
            <span className="truncate">Déconnexion</span>
          </button>
        </div>
      </aside>
    </>
  );
}
