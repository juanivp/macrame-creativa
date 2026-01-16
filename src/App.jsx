import React, { useState, useEffect } from 'react';

// --- ICONOS SVG NATIVOS (Sin dependencias externas) ---
// Estos componentes reemplazan a librerías externas para evitar errores de instalación.

const MenuIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
);

const XIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
);

const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const ChevronRightIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
);

const CalendarIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
);

const HeartIcon = ({ size = 24, className = "", fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
);

const CheckIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12"/></svg>
);

const ArrowRightIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
);

const ExternalLinkIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
);

const MailIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);

// --- COMPONENTE PRINCIPAL ---

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Función para formatear links de Drive
  const getImageUrl = (id) => `https://drive.google.com/uc?export=view&id=${id}`;

  // Mapeo de imágenes compartidas (Fotos reales de Andrea)
  const images = {
    hero: getImageUrl('113UpxjTWG62Zevfdgl6IHr8Ax0x0CLr_'),
    course1: getImageUrl('1mcK4X8RKl_oDwg8_hN4ctY8lCxP7-N3z'),
    membership: getImageUrl('1MhgnWlgDDDKG0kwQnZFUpWOC9D74b_We'),
    bio1: getImageUrl('1RvwuP0dVd9XUvz7WDod1okny4XqDP6oA'),
    bio2: getImageUrl('1ikCmMNHJRjh9iIXKVoS-7_gWYrrDUYNv'),
    course2: getImageUrl('1YgzxNBrmXIeBGqyg6ixys6LaeGuQjRNj')
  };

  const colors = {
    primary: '#4A4238',
    secondary: '#B5835A',
    bg: '#FDFCF8'
  };

  return (
    <div className="min-h-screen font-sans text-[#4A4238] selection:bg-[#B5835A] selection:text-white" style={{ backgroundColor: colors.bg }}>
      
      {/* Accesibilidad: Enlace de salto */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[200] focus:bg-white focus:p-4 shadow-xl">
        Saltar al contenido principal
      </a>

      {/* Header & Navigation */}
      <header className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'top-0 bg-white/90 backdrop-blur-lg shadow-sm py-3' : 'top-0 bg-transparent py-5'}`}>
        <div className="bg-[#B5835A] text-[#FDFCF8] py-2 px-6 text-center text-[9px] md:text-xs font-bold tracking-[0.2em] uppercase absolute top-0 w-full z-10">
          ✨ Próxima clase en vivo: <time dateTime="2024-05-23T19:00">Jueves 19:00hs</time> — <span className="underline cursor-pointer">Unirme al vivo</span>
        </div>
        
        <nav className="max-w-7xl mx-auto px-6 flex justify-between items-center mt-8" aria-label="Navegación principal">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#4A4238] rounded-full flex items-center justify-center text-white font-serif text-xl md:text-2xl italic shadow-inner" aria-hidden="true">M</div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-serif font-black tracking-tighter leading-none text-stone-800">Macramé Creativa</span>
              <span className="text-[9px] uppercase tracking-[0.3em] font-light opacity-70 italic">by Andrea</span>
            </div>
          </div>
          
          <ul className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-widest list-none">
            {['Inicio', 'Cursos', 'Membresía', 'Cosmovisión'].map(item => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="hover:text-[#B5835A] transition-colors relative group">
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#B5835A] transition-all group-hover:w-full" aria-hidden="true"></span>
                </a>
              </li>
            ))}
            <li>
              <button className="bg-[#4A4238] text-white px-6 py-2.5 rounded-full hover:bg-[#B5835A] transition-all transform hover:-translate-y-1 shadow-md flex items-center gap-2 text-[10px] font-bold tracking-widest">
                TIENDA <ExternalLinkIcon size={12} />
              </button>
            </li>
          </ul>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(true)} aria-label="Abrir menú">
            <MenuIcon size={28} />
          </button>
        </nav>
      </header>

      <main id="main-content">
        {/* Hero Section */}
        <section className="relative pt-40 pb-20 md:pt-60 md:pb-40 overflow-hidden" aria-labelledby="hero-title">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <article className="text-center lg:text-left z-10 order-2 lg:order-1">
              <h1 id="hero-title" className="text-5xl md:text-8xl font-serif leading-[0.9] mb-8 text-stone-800">
                Crear con las <br/> <span className="italic text-[#B5835A]">propias manos</span>.
              </h1>
              <p className="text-lg md:text-xl text-stone-600 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed font-light">
                Descubrí el bienestar a través del macramé. Te acompaño a transformar hilos en piezas únicas que cuentan tu historia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="bg-[#B5835A] text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:shadow-2xl transition-all group scale-105 active:scale-95">
                  VER MIS CURSOS
                  <ArrowRightIcon size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
                <div className="flex items-center gap-3 px-6 py-4">
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.2em] border-l-2 border-[#B5835A] pl-4">Comunidad de +220k creativas</span>
                </div>
              </div>
            </article>
            
            <aside className="relative order-1 lg:order-2">
              <div className="absolute inset-0 bg-[#D4A373]/10 rounded-[4rem] rotate-3 -z-10 scale-105"></div>
              <figure className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl relative group border-4 md:border-8 border-white">
                <img 
                  src= "src\assets\macrame1.jpg"
                  alt="Andrea de Macramé Creativa" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1544413647-ad342f068936?q=80&w=800'; }}
                />
                <figcaption className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/95 backdrop-blur-md p-5 rounded-3xl shadow-xl border border-stone-100">
                    <p className="text-[#4A4238] font-serif italic text-base md:text-lg leading-tight text-center">
                      "Cada nudo es una intención, un momento de presencia."
                    </p>
                  </div>
                </figcaption>
              </figure>
            </aside>
          </div>
        </section>

        {/* Cosmovisión / Institucional */}
        <section id="cosmovisión" className="py-24 bg-[#F9F7F2]" aria-labelledby="bio-title">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 md:gap-24 items-center">
            <div className="order-2 md:order-1 relative">
              <div className="grid grid-cols-2 gap-4">
                <figure className="relative">
                  <img src="src/assets/macrame4.jpg" className="rounded-3xl shadow-lg w-full aspect-[3/4] object-cover" alt="Andrea en su taller creativo" />
                </figure>
                <figure className="relative mt-12">
                  <img src="src/assets/macrame7.jpg" className="rounded-3xl shadow-lg w-full aspect-[3/4] object-cover" alt="Detalle técnico de macramé" />
                </figure>
              </div>
            </div>
            
            <article className="order-1 md:order-2">
              <span className="text-[#B5835A] font-bold text-[10px] uppercase tracking-[0.3em] mb-6 block">Nuestra Alma</span>
              <h2 id="bio-title" className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Una mirada <span className="italic text-[#B5835A]">consciente</span></h2>
              <p className="text-stone-600 mb-6 font-light leading-relaxed text-lg text-left">
                Soy Andrea, y en <strong>Macramé Creativa</strong> buscamos rescatar el valor de lo artesanal. Mi cosmovisión no solo se trata de técnica, sino de habitar los espacios con intención y calidez.
              </p>
              <p className="text-stone-600 mb-8 font-light leading-relaxed text-left">
                A través de mis cursos y vivos, mi misión es que encuentres en el macramé una herramienta terapéutica que te permita desconectar del ruido externo para conectar con tu propia capacidad creadora.
              </p>
              <blockquote className="p-8 border-l-4 border-[#B5835A] bg-white rounded-r-2xl shadow-sm italic text-[#4A4238] font-serif">
                "Crear con las manos es una forma de meditación activa que transforma nuestra energía y nuestro hogar."
              </blockquote>
            </article>
          </div>
        </section>

        {/* Membresía - CTA Externo */}
        <section id="membresía" className="py-24" aria-labelledby="membership-title">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-[#4A4238] rounded-[3rem] overflow-hidden shadow-3xl flex flex-col lg:flex-row items-center border border-[#B5835A]/20">
              <article className="lg:w-1/2 p-10 md:p-20 text-white">
                <header>
                  <span className="text-[#B5835A] text-xs font-bold tracking-[0.3em] uppercase mb-6 block">Comunidad Exclusiva</span>
                  <h2 id="membership-title" className="text-4xl md:text-6xl font-serif mb-8 italic text-left">El Club Creativo</h2>
                </header>
                <p className="text-stone-300 mb-10 text-lg font-light leading-relaxed text-left">
                  Sumate a mi espacio de formación continua. Clases semanales, proyectos exclusivos y una red de tejedoras que comparten tu misma pasión.
                </p>
                <ul className="space-y-4 mb-10 list-none">
                  {["Nuevos tutoriales cada semana", "Feedback personalizado", "Descuentos en la tienda"].map((t, i) => (
                    <li key={i} className="flex items-center gap-3 text-stone-300 text-sm">
                      <div className="w-5 h-5 bg-[#B5835A] rounded-full flex items-center justify-center text-white shadow-sm"><CheckIcon size={12} /></div>
                      {t}
                    </li>
                  ))}
                </ul>
                <button className="w-full sm:w-auto bg-[#B5835A] text-white px-10 py-5 rounded-2xl font-bold hover:shadow-[0_0_40px_rgba(181,131,90,0.3)] transition-all flex items-center justify-center gap-3 group active:scale-95">
                  QUIERO SUSCRIBIRME <ExternalLinkIcon size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </article>
              <figure className="lg:w-1/2 w-full aspect-video lg:aspect-auto self-stretch relative overflow-hidden">
                <img 
                  src="src/assets/macrame3.jpg" 
                  className="w-full h-full object-cover opacity-80 hover:scale-110 transition-transform duration-1000" 
                  alt="Membresía Macramé Creativa"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#4A4238] to-transparent lg:block hidden"></div>
              </figure>
            </div>
          </div>
        </section>

        {/* Cursos - Redirección a Tienda */}
        <section id="cursos" className="py-24 bg-white" aria-labelledby="courses-title">
          <div className="max-w-7xl mx-auto px-6">
            <header className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-xl text-left">
                <h2 id="courses-title" className="text-5xl font-serif text-[#4A4238] mb-6">Aprendé a <span className="italic">tu ritmo</span></h2>
                <p className="text-stone-500 font-light text-lg">Cursos digitales pensados para que aprendas paso a paso, con acceso ilimitado para siempre.</p>
              </div>
              <button className="group flex items-center gap-2 font-bold text-[10px] uppercase tracking-[0.2em] text-[#B5835A] hover:text-[#4A4238] transition-colors">
                VER TODA LA TIENDA
                <ChevronRightIcon size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </header>

            <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
              {[
                { 
                  title: "Iniciación al Macramé", 
                  desc: "Aprendé los nudos básicos y creá tus primeros tapices desde cero.",
                  img: "src/assets/macrame2.jpg"
                },
                { 
                  title: "Lámparas y Texturas", 
                  desc: "Especialización en estructuras y patrones avanzados para iluminación.",
                  img: "src/assets/macrame6.jpg"
                },
              ].map((course, i) => (
                <article key={i} className="group text-left">
                  <figure className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden mb-8 shadow-sm group-hover:shadow-2xl transition-all duration-500">
                    <img src={course.img} alt={`Curso: ${course.title}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute bottom-6 left-6">
                      <span className="bg-white/90 backdrop-blur px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#4A4238] shadow-sm">
                        CURSO ONLINE
                      </span>
                    </div>
                  </figure>
                  <h3 className="text-3xl font-serif italic mb-4 group-hover:text-[#B5835A] transition-colors">{course.title}</h3>
                  <p className="text-stone-500 mb-8 font-light leading-relaxed">{course.desc}</p>
                  <button className="w-full md:w-auto px-10 py-4 bg-[#4A4238] text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#B5835A] transition-all active:scale-95 shadow-lg">
                    VER EN MI TIENDA
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Clases Semanales */}
        <section className="py-24 bg-[#F5EBE0] relative overflow-hidden" aria-labelledby="live-title">
          <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
            <span className="inline-block bg-white text-[#B5835A] px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest mb-8 shadow-sm">
              ✨ CADA JUEVES EN INSTAGRAM ✨
            </span>
            <h2 id="live-title" className="text-4xl md:text-7xl font-serif mb-8 italic text-stone-800">Clases Gratuitas en Vivo</h2>
            <p className="text-stone-600 max-w-2xl mx-auto mb-12 font-light text-lg md:text-xl">
              Nos encontramos todas las semanas para aprender juntas, resolver dudas y compartir este arte. No necesitás conocimientos previos.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="flex items-center justify-center gap-3 bg-[#4A4238] text-white px-12 py-5 rounded-full font-bold hover:bg-[#B5835A] transition-all shadow-xl transform hover:scale-105 active:scale-95">
                <InstagramIcon size={20} />
                IR AL PERFIL
              </button>
              <button className="flex items-center justify-center gap-3 bg-white text-[#4A4238] px-12 py-5 rounded-full font-bold hover:bg-stone-50 transition-all border border-stone-200 shadow-sm">
                <CalendarIcon size={20} />
                AGENDAR CLASE
              </button>
            </div>
          </div>
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[18vw] font-serif font-black italic text-stone-200/40 pointer-events-none whitespace-nowrap -z-0" aria-hidden="true">
            MACRAMÉ CREATIVA • 
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-24 bg-white border-y border-stone-100">
          <div className="max-w-4xl mx-auto px-6 text-center text-stone-800">
            <MailIcon size={48} className="mx-auto text-[#B5835A] mb-8" />
            <h2 className="text-4xl font-serif italic mb-6">Unite al News de Nudos</h2>
            <p className="text-stone-500 mb-10 font-light text-lg italic text-center">Recibí tips, patrones gratuitos y novedades antes que nadie.</p>
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={e => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Tu email creativo" 
                className="flex-1 px-8 py-5 rounded-2xl bg-stone-50 border-2 border-transparent focus:border-[#B5835A] transition-all outline-none text-lg text-stone-800"
              />
              <button className="bg-[#B5835A] text-white px-12 py-5 rounded-2xl font-bold hover:shadow-2xl transition-all text-lg active:scale-95">
                SUMARME
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-stone-50 pt-24 pb-12 border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-6 text-left">
          <div className="grid md:grid-cols-4 gap-16 mb-20 text-stone-800">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-[#4A4238] rounded-full flex items-center justify-center text-white font-serif text-xl italic shadow-inner">M</div>
                <span className="text-2xl font-serif italic text-[#4A4238]">Macramé Creativa</span>
              </div>
              <p className="text-stone-500 max-w-sm mb-10 leading-relaxed font-light">
                Espacio de enseñanza y difusión del macramé. Despertamos la creatividad a través de las manos y el corazón.
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com/af_macrame" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-stone-400 hover:text-[#B5835A] transition-all shadow-sm border border-stone-100" aria-label="Instagram">
                  <InstagramIcon size={22} />
                </a>
              </div>
            </div>
            
            <nav aria-labelledby="f-links-1">
              <h5 id="f-links-1" className="font-bold text-[10px] uppercase tracking-[0.3em] mb-8 text-[#B5835A]">Academia</h5>
              <ul className="space-y-4 text-sm font-medium text-stone-400 list-none text-left p-0 m-0">
                <li><a href="#" className="hover:text-[#4A4238] transition-colors">Mis Cursos</a></li>
                <li><a href="#" className="hover:text-[#4A4238] transition-colors">El Club VIP</a></li>
                <li><a href="#" className="hover:text-[#4A4238] transition-colors">Newsletter</a></li>
              </ul>
            </nav>

            <nav aria-labelledby="f-links-2">
              <h5 id="f-links-2" className="font-bold text-[10px] uppercase tracking-[0.3em] mb-8 text-[#B5835A]">Contacto</h5>
              <ul className="space-y-4 text-sm font-medium text-stone-400 list-none text-left p-0 m-0">
                <li><a href="#" className="hover:text-[#4A4238] transition-colors">hola@macramecreativa.com</a></li>
                <li><a href="#" className="hover:text-[#4A4238] transition-colors">Soporte Alumnas</a></li>
              </ul>
            </nav>
          </div>
          
          <section className="pt-10 border-t border-stone-200 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">© 2024 MACRAMÉ CREATIVA. TODOS LOS DERECHOS RESERVADOS.</p>
            <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-stone-400">
              Hecho con <HeartIcon size={14} className="text-[#B5835A] inline mx-1" fill="currentColor" /> para almas creativas
            </p>
          </section>
        </div>
      </footer>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <aside className="fixed inset-0 z-[100] bg-[#FDFCF8] p-10 flex flex-col animate-in fade-in zoom-in duration-300" role="dialog" aria-modal="true">
          <div className="flex justify-between items-center mb-16">
            <span className="text-2xl font-serif italic text-[#B5835A]">Menú</span>
            <button onClick={() => setIsMenuOpen(false)} className="p-3 bg-stone-100 rounded-full" aria-label="Cerrar menú"><XIcon size={28} /></button>
          </div>
          <nav>
            <ul className="flex flex-col gap-10 text-4xl font-serif italic text-[#4A4238] list-none text-left">
              <li><a href="#" onClick={() => setIsMenuOpen(false)}>Inicio</a></li>
              <li><a href="#cursos" onClick={() => setIsMenuOpen(false)}>Cursos</a></li>
              <li><a href="#membresia" onClick={() => setIsMenuOpen(false)}>Membresía</a></li>
              <li><a href="#cosmovision" onClick={() => setIsMenuOpen(false)}>Cosmovisión</a></li>
            </ul>
          </nav>
          <div className="mt-auto">
            <button className="w-full bg-[#B5835A] text-white py-6 rounded-3xl font-bold text-xl shadow-xl active:scale-95 transition-transform uppercase tracking-widest">IR A MI TIENDA</button>
          </div>
        </aside>
      )}
    </div>
  );
};

export default App;