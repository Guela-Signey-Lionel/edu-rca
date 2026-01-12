import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState('documentation');

  const resources = {
    documentation: [
      {
        title: 'Guide de démarrage rapide',
        description: 'Apprenez à utiliser la plateforme EDU-RCA en quelques minutes',
        icon: 'ri-book-open-line',
        type: 'PDF',
        size: '2.5 MB',
        downloads: 1245
      },
      {
        title: 'Manuel d\'utilisation complet',
        description: 'Documentation complète pour tous les utilisateurs',
        icon: 'ri-file-text-line',
        type: 'PDF',
        size: '8.3 MB',
        downloads: 892
      },
      {
        title: 'Guide administrateur',
        description: 'Instructions détaillées pour les administrateurs système',
        icon: 'ri-shield-user-line',
        type: 'PDF',
        size: '5.1 MB',
        downloads: 456
      }
    ],
    tutoriels: [
      {
        title: 'Inscription d\'un nouvel élève',
        description: 'Tutoriel vidéo pas à pas pour inscrire un élève',
        icon: 'ri-video-line',
        type: 'Vidéo',
        duration: '12 min',
        views: 3421
      },
      {
        title: 'Saisie des notes et bulletins',
        description: 'Comment saisir les notes et générer les bulletins',
        icon: 'ri-play-circle-line',
        type: 'Vidéo',
        duration: '18 min',
        views: 2156
      },
      {
        title: 'Gestion des examens',
        description: 'Planifier et gérer les examens nationaux',
        icon: 'ri-video-add-line',
        type: 'Vidéo',
        duration: '25 min',
        views: 1834
      }
    ],
    api: [
      {
        title: 'Documentation API REST',
        description: 'Référence complète de l\'API EDU-RCA',
        icon: 'ri-code-box-line',
        type: 'Web',
        version: 'v2.1',
        endpoints: 47
      },
      {
        title: 'Exemples d\'intégration',
        description: 'Code d\'exemple pour intégrer l\'API',
        icon: 'ri-terminal-box-line',
        type: 'GitHub',
        language: 'Python/JS',
        stars: 234
      },
      {
        title: 'Webhooks et événements',
        description: 'Configuration des webhooks pour les notifications',
        icon: 'ri-webhook-line',
        type: 'Guide',
        events: 15,
        examples: 8
      }
    ],
    formulaires: [
      {
        title: 'Formulaire d\'inscription élève',
        description: 'Modèle officiel pour l\'inscription des élèves',
        icon: 'ri-file-edit-line',
        type: 'DOCX',
        size: '245 KB',
        downloads: 5678
      },
      {
        title: 'Demande de transfert',
        description: 'Formulaire de demande de transfert d\'établissement',
        icon: 'ri-file-transfer-line',
        type: 'PDF',
        size: '180 KB',
        downloads: 2341
      },
      {
        title: 'Fiche de renseignements',
        description: 'Fiche de renseignements pour les enseignants',
        icon: 'ri-profile-line',
        type: 'DOCX',
        size: '320 KB',
        downloads: 1567
      }
    ]
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <img 
                src="https://static.readdy.ai/image/2cc1fd764c88cec0ebc40aa19f048a3c/53d9d030c545ea85f551d223210ca347.png" 
                alt="EDU-RCA Logo" 
                className="h-12 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-gray-900">EDU-RCA</span>
                <span className="text-xs text-gray-600">Ministère de l'Éducation</span>
              </div>
            </Link>

            <Link to="/" className="text-gray-600 hover:text-blue-900 transition-colors cursor-pointer">
              <i className="ri-arrow-left-line mr-2"></i>
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-32 pb-16 bg-gradient-to-br from-blue-900 via-blue-800 to-emerald-700">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Centre de Ressources</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Documentation, tutoriels, guides et outils pour vous accompagner dans l'utilisation de la plateforme EDU-RCA
            </p>
          </div>
        </div>
      </div>

      {/* Catégories */}
      <div className="max-w-7xl mx-auto px-6 -mt-8">
        <div className="bg-white rounded-2xl shadow-xl p-2 flex gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveCategory('documentation')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap cursor-pointer ${
              activeCategory === 'documentation'
                ? 'bg-blue-900 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <i className="ri-book-line mr-2"></i>
            Documentation
          </button>
          <button
            onClick={() => setActiveCategory('tutoriels')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap cursor-pointer ${
              activeCategory === 'tutoriels'
                ? 'bg-blue-900 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <i className="ri-video-line mr-2"></i>
            Tutoriels
          </button>
          <button
            onClick={() => setActiveCategory('api')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap cursor-pointer ${
              activeCategory === 'api'
                ? 'bg-blue-900 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <i className="ri-code-line mr-2"></i>
            API & Intégrations
          </button>
          <button
            onClick={() => setActiveCategory('formulaires')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap cursor-pointer ${
              activeCategory === 'formulaires'
                ? 'bg-blue-900 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <i className="ri-file-list-line mr-2"></i>
            Formulaires
          </button>
        </div>
      </div>

      {/* Contenu des ressources */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources[activeCategory as keyof typeof resources].map((resource, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-all">
                <i className={`${resource.icon} text-3xl text-blue-900`}></i>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-900 transition-colors">
                {resource.title}
              </h3>
              
              <p className="text-gray-600 text-sm mb-4">
                {resource.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <i className="ri-file-line"></i>
                    {resource.type}
                  </span>
                  {'size' in resource && (
                    <span>{resource.size}</span>
                  )}
                  {'duration' in resource && (
                    <span>{resource.duration}</span>
                  )}
                  {'version' in resource && (
                    <span>{resource.version}</span>
                  )}
                </div>
                
                <button className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center hover:bg-blue-800 transition-all whitespace-nowrap cursor-pointer">
                  <i className="ri-download-line text-white"></i>
                </button>
              </div>

              {'downloads' in resource && (
                <div className="mt-3 text-xs text-gray-500">
                  <i className="ri-download-2-line mr-1"></i>
                  {resource.downloads} téléchargements
                </div>
              )}
              {'views' in resource && (
                <div className="mt-3 text-xs text-gray-500">
                  <i className="ri-eye-line mr-1"></i>
                  {resource.views} vues
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Section FAQ */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Questions Fréquentes
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                question: 'Comment inscrire un nouvel élève ?',
                answer: 'Connectez-vous à votre compte, accédez au module Inscriptions, puis cliquez sur "Nouvelle inscription". Suivez les étapes et téléchargez les documents requis.'
              },
              {
                question: 'Comment générer un bulletin de notes ?',
                answer: 'Dans le module Bulletins, sélectionnez la classe et la période, puis cliquez sur "Générer les bulletins". Vous pouvez les télécharger individuellement ou en lot.'
              },
              {
                question: 'Comment accéder à l\'API ?',
                answer: 'Contactez l\'administrateur système pour obtenir vos clés API. Consultez la documentation API pour les endpoints disponibles et les exemples d\'utilisation.'
              },
              {
                question: 'Qui contacter pour le support technique ?',
                answer: 'Envoyez un email à support@edu-rca.cf ou appelez le +236 21 61 00 00. Notre équipe est disponible du lundi au vendredi de 8h à 17h.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-stone-50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-start gap-3">
                  <i className="ri-question-line text-blue-900 text-xl mt-1"></i>
                  {faq.question}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed pl-8">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Support */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-br from-blue-900 to-emerald-700 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Besoin d'aide supplémentaire ?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Notre équipe de support est là pour vous accompagner dans l'utilisation de la plateforme
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-900 rounded-full hover:bg-blue-50 transition-all font-semibold flex items-center gap-2 whitespace-nowrap cursor-pointer">
              <i className="ri-mail-line"></i>
              Contacter le support
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white/10 transition-all font-semibold flex items-center gap-2 whitespace-nowrap cursor-pointer">
              <i className="ri-phone-line"></i>
              Demander une démo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
