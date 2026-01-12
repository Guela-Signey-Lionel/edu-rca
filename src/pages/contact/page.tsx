import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ContactPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const formBody = new URLSearchParams();
      Object.entries(formData).forEach(([key, value]) => {
        formBody.append(key, value);
      });

      const response = await fetch('https://readdy.ai/api/form/d5gi1npia7n1eqcquf4g', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString()
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <Link to="/" className="flex items-center space-x-2 sm:space-x-3">
              <img 
                src="https://static.readdy.ai/image/2cc1fd764c88cec0ebc40aa19f048a3c/53d9d030c545ea85f551d223210ca347.png" 
                alt="EDU-RCA Logo" 
                className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
              />
              <span className="text-lg sm:text-xl font-bold text-gray-900 hidden sm:inline">SGE Centrafrique</span>
              <span className="text-base font-bold text-gray-900 sm:hidden">SGE</span>
            </Link>

            <div className="hidden lg:flex items-center space-x-2">
              <Link to="/resources" className="text-gray-700 hover:text-teal-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap">
                Ressources
              </Link>
              <Link to="/contact" className="text-teal-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap">
                Contact
              </Link>
              <Link to="/login" className="text-gray-700 hover:text-teal-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap">
                Connexion
              </Link>
              <Link to="/register" className="bg-teal-500 hover:bg-teal-600 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap">
                S'inscrire
              </Link>
              <Link to="/admin/login" className="bg-gray-800 hover:bg-gray-900 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap">
                Admin
              </Link>
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">
              <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <>
            <div className="fixed inset-0 bg-black/50 lg:hidden" onClick={() => setMobileMenuOpen(false)}></div>
            <div className="fixed top-16 sm:top-20 right-0 w-64 bg-white shadow-xl lg:hidden border-l border-gray-200 h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] overflow-y-auto">
              <div className="flex flex-col p-4 space-y-2">
                <Link to="/resources" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:bg-gray-100 px-4 py-3 rounded-lg text-base font-medium transition-colors">
                  <i className="ri-book-line mr-3"></i>Ressources
                </Link>
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-teal-600 bg-teal-50 px-4 py-3 rounded-lg text-base font-medium transition-colors">
                  <i className="ri-mail-line mr-3"></i>Contact
                </Link>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:bg-gray-100 px-4 py-3 rounded-lg text-base font-medium transition-colors">
                  <i className="ri-login-box-line mr-3"></i>Connexion
                </Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-3 rounded-lg text-base font-semibold transition-colors text-center">
                  <i className="ri-user-add-line mr-2"></i>S'inscrire
                </Link>
                <Link to="/admin/login" onClick={() => setMobileMenuOpen(false)} className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-3 rounded-lg text-base font-semibold transition-colors text-center">
                  <i className="ri-admin-line mr-2"></i>Admin
                </Link>
              </div>
            </div>
          </>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-24 sm:pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Contactez-nous
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Notre équipe est à votre disposition pour répondre à toutes vos questions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info Cards */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                  <i className="ri-phone-line text-2xl text-teal-600"></i>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Téléphone</h3>
                <p className="text-gray-600 text-sm mb-3">Appelez-nous directement</p>
                <a href="tel:+23672903359" className="text-teal-600 hover:text-teal-700 font-medium block">
                  +236 72 90 33 59
                </a>
                <a href="tel:+237687789930" className="text-teal-600 hover:text-teal-700 font-medium block mt-1">
                  +237 687 789 930
                </a>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                  <i className="ri-mail-line text-2xl text-orange-600"></i>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Email</h3>
                <p className="text-gray-600 text-sm mb-3">Envoyez-nous un message</p>
                <a href="mailto:signeylguela@gmail.com" className="text-orange-600 hover:text-orange-700 font-medium block break-all">
                  signeylguela@gmail.com
                </a>
                <a href="mailto:edurca25@gmail.com" className="text-orange-600 hover:text-orange-700 font-medium block mt-1">
                  edurca25@gmail.com
                </a>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <i className="ri-map-pin-line text-2xl text-blue-600"></i>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Adresse</h3>
                <p className="text-gray-600 text-sm">
                  Ministère de l'Éducation Nationale<br />
                  Avenue de l'Indépendance<br />
                  Bangui, République Centrafricaine
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                  <i className="ri-time-line text-2xl text-emerald-600"></i>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Horaires</h3>
                <p className="text-gray-600 text-sm">
                  Lundi - Vendredi: 8h00 - 17h00<br />
                  Samedi: 8h00 - 12h00<br />
                  Dimanche: Fermé
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Envoyez-nous un message</h2>
                
                <form id="contact-form" data-readdy-form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                        placeholder="Votre nom"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                      placeholder="+236 XX XX XX XX"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                      Sujet *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all cursor-pointer"
                    >
                      <option value="">Sélectionnez un sujet</option>
                      <option value="information">Demande d'information</option>
                      <option value="support">Support technique</option>
                      <option value="inscription">Inscription</option>
                      <option value="partenariat">Partenariat</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      maxLength={500}
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all resize-none"
                      placeholder="Décrivez votre demande..."
                    ></textarea>
                    <p className="text-xs text-gray-500 mt-1">
                      {formData.message.length}/500 caractères
                    </p>
                  </div>

                  {submitStatus === 'success' && (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3">
                      <i className="ri-checkbox-circle-fill text-emerald-600 text-xl flex-shrink-0 mt-0.5"></i>
                      <div>
                        <p className="font-semibold text-emerald-900">Message envoyé avec succès !</p>
                        <p className="text-sm text-emerald-700 mt-1">Nous vous répondrons dans les plus brefs délais.</p>
                      </div>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                      <i className="ri-error-warning-fill text-red-600 text-xl flex-shrink-0 mt-0.5"></i>
                      <div>
                        <p className="font-semibold text-red-900">Erreur d'envoi</p>
                        <p className="text-sm text-red-700 mt-1">Veuillez réessayer ou nous contacter directement.</p>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-teal-500 hover:bg-teal-600 disabled:bg-gray-400 text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <i className="ri-loader-4-line animate-spin"></i>
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <i className="ri-send-plane-fill"></i>
                        Envoyer le message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
