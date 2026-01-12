
interface HeaderProps {
  adminInfo: any;
  onLogout: () => void;
}

export default function Header({ adminInfo, onLogout }: HeaderProps) {
  // Protection contre adminInfo undefined
  if (!adminInfo) {
    return null;
  }

  return (
    <header className="bg-white border-b border-gray-200 px-8 py-4">
      <div className="flex items-center justify-between">
        {/* Titre */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tableau de Bord Administrateur</h1>
          <p className="text-sm text-gray-600 mt-1">
            Gestion complète du système éducatif national
          </p>
        </div>

        {/* Profil et actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all cursor-pointer">
            <i className="ri-notification-3-line text-gray-700 text-xl"></i>
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>

          {/* Profil */}
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">{adminInfo.email}</p>
              <p className="text-xs text-gray-600">{adminInfo.role}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center">
              <i className="ri-user-line text-white text-xl"></i>
            </div>
          </div>

          {/* Déconnexion */}
          <button
            onClick={onLogout}
            className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <i className="ri-logout-box-line"></i>
            <span className="text-sm font-medium">Déconnexion</span>
          </button>
        </div>
      </div>
    </header>
  );
}
