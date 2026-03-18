import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Terminal, 
  Server, 
  Shield, 
  Code, 
  Database, 
  Cpu, 
  ExternalLink, 
  ChevronRight,
  Download,
  MapPin,
  Calendar,
  Phone,
  Lock,
  Network
} from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('accueil');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['accueil', 'a-propos', 'competences', 'projets', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-500/30">
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold text-white tracking-tighter cursor-pointer" onClick={() => scrollTo('accueil')}>
            <span className="text-cyan-400">/</span>EnesEken
          </div>
          <div className="hidden md:flex space-x-8">
            {['Accueil', 'À propos', 'Compétences', 'Projets', 'Contact'].map((item) => {
              const id = item.toLowerCase().replace('à ', 'a-').normalize("NFD").replace(/[\u0300-\u036f]/g, "");
              return (
                <button
                  key={item}
                  onClick={() => scrollTo(id)}
                  className={`text-sm font-medium transition-colors hover:text-cyan-400 ${activeSection === id ? 'text-cyan-400' : 'text-slate-400'}`}
                >
                  {item}
                </button>
              );
            })}
          </div>
          <button 
            onClick={() => scrollTo('contact')}
            className="hidden md:inline-flex items-center px-4 py-2 border border-cyan-500 text-cyan-500 rounded-md hover:bg-cyan-500 hover:text-slate-950 transition-all text-sm font-semibold"
          >
            Me recruter
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="accueil" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 max-w-7xl mx-auto flex flex-col justify-center min-h-screen">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-sm font-medium mb-6 w-fit border border-emerald-500/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Recherche Alternance - Cybersécurité</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6">
          Je suis <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Enes EKEN</span>.<br />
          Étudiant en <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-500">BUT Informatique</span>.
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
          Actuellement à l'IUT Lyon 1 (La Doua). Passionné par l'administration système, le réseau et la <strong className="text-slate-200">Cybersécurité</strong>. 
          Je construis des bases solides en développement et en infrastructure pour sécuriser les systèmes de demain.
        </p>
        
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <button onClick={() => scrollTo('projets')} className="px-8 py-4 bg-cyan-500 text-slate-950 font-bold rounded-lg hover:bg-cyan-400 transition-colors flex items-center justify-center">
            Voir mes projets <ChevronRight className="ml-2 w-5 h-5" />
          </button>
          <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition-colors flex items-center justify-center border border-slate-700">
            <Download className="mr-2 w-5 h-5" /> Télécharger mon CV
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="a-propos" className="py-20 bg-slate-900/50 border-y border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/2">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-2xl blur opacity-20"></div>
                <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-8">
                  <Terminal className="w-10 h-10 text-cyan-400 mb-6" />
                  <h2 className="text-3xl font-bold text-white mb-4">À propos de moi</h2>
                  <p className="text-slate-400 mb-4 leading-relaxed">
                    Étudiant en BUT Informatique (2025-2028) à l'IUT Lyon 1 (La Doua), j'ai développé un fort attrait pour l'infrastructure informatique et la cybersécurité. 
                  </p>
                  <p className="text-slate-400 leading-relaxed mb-6">
                    Au-delà de ma formation académique où j'ai pu travailler sur l'administration Linux et l'algorithmique, je me forme en autodidacte (Lab) sur des environnements d'entreprise comme Active Directory. Je suis à la recherche d'une <strong>alternance en Cybersécurité</strong> ou Administration Système/Réseau.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-300">
                    <div className="flex items-center"><MapPin className="w-4 h-4 mr-3 text-cyan-500" /> Lyon, France</div>
                    <div className="flex items-center"><Calendar className="w-4 h-4 mr-3 text-cyan-500" /> Dispo : À définir</div>
                    <div className="flex items-center"><Phone className="w-4 h-4 mr-3 text-cyan-500" /> 06 17 48 25 14</div>
                    <div className="flex items-center"><Mail className="w-4 h-4 mr-3 text-cyan-500" /> ekenenes02@gmail.com</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col items-center text-center hover:border-emerald-500/50 transition-colors">
                <Shield className="w-8 h-8 text-emerald-400 mb-3" />
                <h3 className="text-white font-semibold mb-1">Cybersécurité</h3>
                <p className="text-xs text-slate-500">Labs, AD, GPO</p>
              </div>
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col items-center text-center hover:border-purple-500/50 transition-colors">
                <Network className="w-8 h-8 text-purple-400 mb-3" />
                <h3 className="text-white font-semibold mb-1">Réseau & Sys</h3>
                <p className="text-xs text-slate-500">Linux, Bash, Services</p>
              </div>
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col items-center text-center hover:border-blue-500/50 transition-colors">
                <Code className="w-8 h-8 text-blue-400 mb-3" />
                <h3 className="text-white font-semibold mb-1">Développement</h3>
                <p className="text-xs text-slate-500">C, Java, IHM, SQL</p>
              </div>
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col items-center text-center hover:border-orange-500/50 transition-colors">
                <Cpu className="w-8 h-8 text-orange-400 mb-3" />
                <h3 className="text-white font-semibold mb-1">Soft Skills</h3>
                <p className="text-xs text-slate-500">Dépannage, Résolution</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="competences" className="py-20 max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Mes Compétences</h2>
          <div className="w-20 h-1 bg-cyan-500 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Bloc 1 */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 hover:bg-slate-900 transition-colors">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-6 border border-purple-500/20">
              <Server className="text-purple-400 w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-6">Système & Réseau</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {['Linux', 'Bash / Scripting', 'Services Réseau', 'Active Directory', 'GPO', 'Annuaire LDAP'].map(tech => (
                <span key={tech} className="px-3 py-1 bg-slate-800 text-slate-300 rounded-md text-sm border border-slate-700">{tech}</span>
              ))}
            </div>
            <p className="text-sm text-slate-500 italic">* Active Directory en cours d'apprentissage</p>
          </div>

          {/* Bloc 2 */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 hover:bg-slate-900 transition-colors">
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6 border border-blue-500/20">
              <Code className="text-blue-400 w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-6">Développement</h3>
            <div className="flex flex-wrap gap-2">
              {['C', 'Java', 'HTML / CSS', 'IHM', 'PL/SQL', 'Algorithmique'].map(tech => (
                <span key={tech} className="px-3 py-1 bg-slate-800 text-slate-300 rounded-md text-sm border border-slate-700">{tech}</span>
              ))}
            </div>
          </div>

          {/* Bloc 3 */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 hover:bg-slate-900 transition-colors">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-6 border border-emerald-500/20">
              <Shield className="text-emerald-400 w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-6">Profil & Langues</h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-slate-400 mb-2">Qualités</h4>
                <div className="flex flex-col space-y-2 text-sm text-slate-300">
                  <div className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mr-2"></div> Résolution de problèmes</div>
                  <div className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mr-2"></div> Dépannage (Troubleshooting)</div>
                  <div className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mr-2"></div> Intérêt: Tech & Jeux-vidéos</div>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-400 mb-2 mt-4">Langues</h4>
                <div className="flex flex-col space-y-2 text-sm text-slate-300">
                  <div className="flex justify-between items-center"><span>Anglais</span> <span className="text-cyan-400">Courant</span></div>
                  <div className="flex justify-between items-center"><span>Français</span> <span className="text-cyan-400">Courant</span></div>
                  <div className="flex justify-between items-center"><span>Italien</span> <span className="text-slate-500">Débutant</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projets" className="py-20 bg-slate-900/30 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Projets Académiques & Labs</h2>
              <div className="w-20 h-1 bg-cyan-500 rounded-full mb-4"></div>
              <p className="text-slate-400 max-w-xl">Aperçu de mes SAE (Situations d'Apprentissage et d'Évaluation) à l'IUT et de ma formation en autodidacte.</p>
            </div>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hidden sm:flex items-center text-cyan-400 hover:text-cyan-300 transition-colors font-medium">
              Voir mon GitHub <Github className="ml-2 w-5 h-5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Projet 1 */}
            <div className="group bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-emerald-500/50 transition-all hover:-translate-y-1">
              <div className="h-48 bg-slate-800 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/50 to-slate-900/50"></div>
                <Lock className="w-16 h-16 text-slate-600 relative z-10 group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col h-full">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">Lab Cybersécurité</h3>
                <p className="text-cyan-500 text-xs font-semibold mb-3 uppercase tracking-wider">Auto-Formation</p>
                <p className="text-slate-400 text-sm mb-4 flex-grow">
                  Création d'un laboratoire virtuel pour l'auto-formation en cybersécurité. Apprentissage approfondi d'Active Directory : déploiement de l'environnement, gestion de l'annuaire LDAP et configuration des GPO (Stratégies de groupe).
                </p>
                <div className="flex gap-2 mb-6 flex-wrap">
                  <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-300">Active Directory</span>
                  <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-300">GPO</span>
                  <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-300">LDAP</span>
                </div>
              </div>
            </div>

            {/* Projet 2 */}
            <div className="group bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 transition-all hover:-translate-y-1">
              <div className="h-48 bg-slate-800 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 to-slate-900/50"></div>
                <Network className="w-16 h-16 text-slate-600 relative z-10 group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col h-full">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">Administration Système & Réseau</h3>
                <p className="text-cyan-500 text-xs font-semibold mb-3 uppercase tracking-wider">SAE IUT Lyon 1</p>
                <p className="text-slate-400 text-sm mb-4 flex-grow">
                  Installation et configuration de services réseau sous environnement Linux. Utilisation poussée de Bash pour l'automatisation des tâches, la gestion fine des droits utilisateurs et la configuration IP.
                </p>
                <div className="flex gap-2 mb-6 flex-wrap">
                  <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-300">Linux</span>
                  <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-300">Bash Scripting</span>
                  <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-300">Réseau</span>
                </div>
              </div>
            </div>

            {/* Projet 3 */}
            <div className="group bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 transition-all hover:-translate-y-1">
              <div className="h-48 bg-slate-800 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 to-slate-900/50"></div>
                <Database className="w-16 h-16 text-slate-600 relative z-10 group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col h-full">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">Gestion de Flux de Données</h3>
                <p className="text-cyan-500 text-xs font-semibold mb-3 uppercase tracking-wider">SAE IUT Lyon 1</p>
                <p className="text-slate-400 text-sm mb-4 flex-grow">
                  Développement d'un parser pour l'extraction et le traitement de fichiers CSV. Implémentation d'algorithmes de tri et de filtrage multicritères avec analyse de la complexité algorithmique.
                </p>
                <div className="flex gap-2 mb-6 flex-wrap">
                  <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-300">Algorithmique</span>
                  <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-300">Parsing CSV</span>
                  <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-300">Data</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-500/10 text-cyan-400 mb-8 border border-cyan-500/20">
          <Mail className="w-8 h-8" />
        </div>
        <h2 className="text-4xl font-bold text-white mb-6">Prêt à collaborer ?</h2>
        <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
          Je suis activement à la recherche d'une alternance en Cybersécurité ou Administration Système. 
          Mon profil vous intéresse ? N'hésitez pas à me contacter !
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
          <a href="mailto:ekenenes02@gmail.com" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-950 font-bold rounded-lg hover:bg-cyan-400 transition-colors text-lg shadow-[0_0_30px_-5px_rgba(34,211,238,0.3)] hover:shadow-[0_0_40px_-5px_rgba(34,211,238,0.5)]">
            Envoyer un e-mail
          </a>
          <a href="tel:0617482514" className="w-full sm:w-auto px-8 py-4 bg-slate-800 border border-slate-700 text-white font-bold rounded-lg hover:bg-slate-700 transition-colors text-lg flex items-center justify-center">
            <Phone className="w-5 h-5 mr-2" /> 06 17 48 25 14
          </a>
        </div>

        <div className="flex justify-center space-x-8">
          <a href="#" className="flex flex-col items-center text-slate-400 hover:text-cyan-400 transition-colors group">
            <div className="p-4 bg-slate-900 rounded-full border border-slate-800 group-hover:border-cyan-400/50 mb-3 transition-colors">
              <Linkedin className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium">LinkedIn</span>
          </a>
          <a href="https://github.com/enes-eken" target="_blank" rel="noreferrer" className="flex flex-col items-center text-slate-400 hover:text-cyan-400 transition-colors group">
            <div className="p-4 bg-slate-900 rounded-full border border-slate-800 group-hover:border-cyan-400/50 mb-3 transition-colors">
              <Github className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium">GitHub</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>Conçu et développé par Enes EKEN.</p>
        <p className="mt-2">© {new Date().getFullYear()} — BUT Informatique (IUT Lyon 1)</p>
      </footer>
    </div>
  );
}