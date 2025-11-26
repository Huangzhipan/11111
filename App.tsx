import React, { useState } from 'react';
import { Menu, X, Globe, ArrowRight, Check, Factory } from 'lucide-react';
import { TRANSLATIONS, NAV_ITEMS, PRODUCTS, ADVANTAGES, FAQS } from './constants';
import { Language } from './types';

function App() {
  const [lang, setLang] = useState<Language>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'zh' : 'en');
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans">
      {/* Navigation */}
      <header className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-slate-900 tracking-tight">KOCHIHOME</span>
              <span className="text-xs text-slate-500">Guangzhou Xingchi E-commerce</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8 items-center">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.key}
                  onClick={() => scrollToSection(item.href)}
                  className="text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors"
                >
                  {t.nav[item.key as keyof typeof t.nav]}
                </button>
              ))}
              <button
                onClick={toggleLang}
                className="flex items-center space-x-1 text-sm font-semibold text-orange-600 border border-orange-200 px-3 py-1 rounded-full hover:bg-orange-50"
              >
                <Globe size={16} />
                <span>{lang === 'en' ? 'EN' : '中文'}</span>
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-4">
              <button
                onClick={toggleLang}
                className="text-sm font-semibold text-orange-600"
              >
                {lang === 'en' ? 'EN' : '中文'}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-600 hover:text-slate-900"
              >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.key}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full text-left px-3 py-4 text-base font-medium text-slate-600 hover:text-orange-600 hover:bg-slate-50 border-b border-slate-50"
                >
                  {t.nav[item.key as keyof typeof t.nav]}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="hero" className="relative pt-20 flex items-center min-h-[600px] lg:h-[800px] overflow-hidden">
          {/* Background Image Overlay */}
          <div className="absolute inset-0 z-0">
             <img 
               src="https://picsum.photos/1920/1080?random=10" 
               alt="Factory Background" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                {t.hero.title}
              </h1>
              <p className="text-lg md:text-xl text-slate-200 mb-8 leading-relaxed">
                {t.hero.subtitle}
              </p>
              <button 
                onClick={() => scrollToSection('#contact')}
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all transform hover:scale-105 flex items-center gap-2"
              >
                {t.hero.cta} <ArrowRight size={20} />
              </button>
            </div>

            {/* Stats Cards */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[t.hero.stat1, t.hero.stat2, t.hero.stat3].map((stat, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl">
                  <p className="text-2xl font-bold text-orange-400">{stat.split(' ')[0]} {stat.split(' ')[1]}</p>
                  <p className="text-slate-300">{stat.split(' ').slice(2).join(' ')}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-orange-600 font-bold uppercase tracking-wider text-sm">{t.nav.about}</span>
                <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-6">{t.about.title}</h2>
                <h3 className="text-xl text-slate-600 mb-6">{t.about.subtitle}</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">{t.about.p1}</p>
                <p className="text-slate-600 mb-6 leading-relaxed">{t.about.p2}</p>
                <div className="flex gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                    <p className="text-xs text-slate-500 uppercase">Location</p>
                    <p className="font-semibold text-slate-900">{t.about.location}</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                    <p className="text-xs text-slate-500 uppercase">Focus</p>
                    <p className="font-semibold text-slate-900">{t.about.focus}</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <img src="https://picsum.photos/400/600?random=20" alt="Factory" className="rounded-lg shadow-md w-full h-64 object-cover" />
                <img src="https://picsum.photos/400/600?random=21" alt="Team" className="rounded-lg shadow-md w-full h-64 object-cover mt-8" />
              </div>
            </div>
          </div>
        </section>

        {/* Factory Strength */}
        <section id="factory" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-orange-600 font-bold uppercase tracking-wider text-sm">{t.nav.factory}</span>
              <h2 className="text-3xl font-bold text-slate-900 mt-2">{t.factory.title}</h2>
              <p className="text-slate-500 mt-4 max-w-2xl mx-auto">{t.factory.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: t.factory.f1_title, desc: t.factory.f1_desc, img: 'https://picsum.photos/400/300?random=30' },
                { title: t.factory.f2_title, desc: t.factory.f2_desc, img: 'https://picsum.photos/400/300?random=31' },
                { title: t.factory.f3_title, desc: t.factory.f3_desc, img: 'https://picsum.photos/400/300?random=32' },
                { title: t.factory.f4_title, desc: t.factory.f4_desc, img: 'https://picsum.photos/400/300?random=33' },
              ].map((item, idx) => (
                <div key={idx} className="group relative overflow-hidden rounded-xl shadow-lg">
                  <img src={item.img} alt={item.title} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-6">
                    <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-slate-300 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-orange-600 font-bold uppercase tracking-wider text-sm">{t.nav.products}</span>
              <h2 className="text-3xl font-bold text-slate-900 mt-2">{t.products.title}</h2>
              <p className="text-slate-500 mt-4">{t.products.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PRODUCTS.map((product) => (
                <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100">
                  <div className="h-64 bg-slate-200 overflow-hidden">
                    <img src={product.image} alt={lang === 'en' ? product.nameEn : product.nameZh} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-800 mb-3">{lang === 'en' ? product.nameEn : product.nameZh}</h3>
                    <ul className="space-y-2 mb-6">
                      {(lang === 'en' ? product.featuresEn : product.featuresZh).map((feat, i) => (
                        <li key={i} className="flex items-start text-sm text-slate-600">
                          <Check size={16} className="text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                    <button 
                      onClick={() => setSelectedProduct(product.id)}
                      className="w-full py-2 border border-slate-300 rounded-lg text-slate-600 font-medium hover:border-orange-500 hover:text-orange-600 transition-colors"
                    >
                      {t.products.viewDetails}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="bg-white rounded-2xl max-w-2xl w-full p-6 relative animate-fade-in">
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200"
              >
                <X size={20} />
              </button>
              
              {PRODUCTS.filter(p => p.id === selectedProduct).map(product => (
                <div key={product.id} className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/2">
                    <img src={product.image} className="rounded-xl w-full object-cover h-64 md:h-full" alt="Product" />
                  </div>
                  <div className="md:w-1/2 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">{lang === 'en' ? product.nameEn : product.nameZh}</h3>
                    <p className="text-slate-500 mb-4">{t.oem.desc}</p>
                    <div className="space-y-3">
                       {(lang === 'en' ? product.featuresEn : product.featuresZh).map((feat, i) => (
                        <div key={i} className="flex items-center text-slate-700 bg-slate-50 p-2 rounded">
                          <Check size={16} className="text-orange-500 mr-2" />
                          {feat}
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={() => { setSelectedProduct(null); scrollToSection('#contact'); }}
                      className="mt-8 bg-orange-600 text-white py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors"
                    >
                      {t.hero.cta}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* OEM Process */}
        <section id="oem" className="py-20 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">{t.nav.oem}</span>
              <h2 className="text-3xl font-bold mt-2">{t.oem.title}</h2>
              <p className="text-slate-400 mt-4 max-w-2xl mx-auto">{t.oem.desc}</p>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center relative space-y-8 md:space-y-0">
               {/* Connecting Line (Desktop) */}
               <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-700 -z-10 transform -translate-y-1/2"></div>
               
               {[t.oem.step1, t.oem.step2, t.oem.step3, t.oem.step4, t.oem.step5].map((step, idx) => (
                 <div key={idx} className="flex flex-col items-center bg-slate-900 p-4">
                   <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-orange-500 flex items-center justify-center text-xl font-bold shadow-lg shadow-orange-500/20 mb-4">
                     {idx + 1}
                   </div>
                   <span className="font-semibold tracking-wide">{step}</span>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* Advantages */}
        <section id="advantages" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900">{t.advantages.title}</h2>
              <p className="text-slate-500 mt-2">{t.advantages.subtitle}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {ADVANTAGES.map((adv, idx) => (
                <div key={idx} className="p-8 border border-slate-100 rounded-2xl bg-slate-50/50 hover:bg-white hover:shadow-xl transition-all duration-300">
                  <div className="mb-6">{adv.icon}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{lang === 'en' ? adv.titleEn : adv.titleZh}</h3>
                  <p className="text-slate-600 leading-relaxed">{lang === 'en' ? adv.descEn : adv.descZh}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Scenarios Gallery */}
        <section id="scenarios" className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">{t.scenarios.title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[t.scenarios.s1, t.scenarios.s2, t.scenarios.s3, t.scenarios.s4].map((label, idx) => (
                <div key={idx} className="relative group overflow-hidden rounded-lg aspect-[3/4]">
                  <img src={`https://picsum.photos/400/600?random=${40 + idx}`} alt={label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <p className="text-white font-medium text-center">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">{t.faq.title}</h2>
            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <div key={idx} className="border border-slate-200 rounded-lg overflow-hidden">
                  <button 
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full flex justify-between items-center p-5 text-left bg-slate-50 hover:bg-slate-100 transition-colors"
                  >
                    <span className="font-semibold text-slate-800">{lang === 'en' ? faq.questionEn : faq.questionZh}</span>
                    <span className={`transform transition-transform ${activeFaq === idx ? 'rotate-180' : ''} text-orange-500`}>
                      ▼
                    </span>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeFaq === idx ? 'max-h-48 p-5 bg-white' : 'max-h-0'}`}>
                    <p className="text-slate-600">
                      {lang === 'en' ? faq.answerEn : faq.answerZh}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20 bg-slate-900 text-slate-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Form */}
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">{t.contact.title}</h2>
                <p className="text-slate-400 mb-8">{t.contact.subtitle}</p>
                
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert(t.contact.success); }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">{t.contact.name}</label>
                      <input type="text" required className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-orange-500 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">{t.contact.company}</label>
                      <input type="text" required className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-orange-500 transition-colors" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">{t.contact.email}</label>
                      <input type="email" required className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-orange-500 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">{t.contact.phone}</label>
                      <input type="text" className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-orange-500 transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">{t.contact.message}</label>
                    <textarea rows={4} required className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-orange-500 transition-colors"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-lg transition-colors">
                    {t.contact.submit}
                  </button>
                </form>
              </div>

              {/* Info */}
              <div className="flex flex-col justify-center space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-6">{t.contact.infoTitle}</h3>
                  <div className="space-y-4">
                     <div className="flex items-start">
                       <Factory className="text-orange-500 mr-4 mt-1" />
                       <div>
                         <p className="text-white font-medium">{t.contact.companyName}</p>
                         <p className="text-sm text-slate-400">{t.contact.factoryName}</p>
                       </div>
                     </div>
                     <div className="flex items-start">
                       <Globe className="text-orange-500 mr-4 mt-1" />
                       <p>Room 101, Business Center, Guangzhou, China</p>
                     </div>
                     <div className="flex items-center">
                       <div className="w-6 flex justify-center mr-4 text-orange-500 font-bold">@</div>
                       <p>info@kochihome-hanger.com</p>
                     </div>
                  </div>
                </div>

                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                  <p className="text-sm text-slate-400 mb-4">We actively supply to:</p>
                  <div className="flex flex-wrap gap-3">
                    {['Amazon', 'TikTok Shop', 'Walmart', 'Carrefour', 'Local Boutiques'].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-slate-700 rounded-full text-xs font-medium text-slate-300">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black py-8 border-t border-slate-800 text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} KOCHIHOME & Guangzhou Xingchi E-commerce Co., Ltd. {t.footer.rights}</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-white transition-colors">{t.footer.terms}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;