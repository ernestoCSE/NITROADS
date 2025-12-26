
import React, { useState, useEffect, useRef } from 'react';
import { Logo } from './components/Logo';
import { getBrandAdvice } from './services/gemini';
import { Message, Project, Service } from './types';
import { 
  Palette, 
  Layers, 
  Monitor, 
  Send, 
  MessageSquare, 
  ChevronRight, 
  Star, 
  TrendingUp,
  X,
  Menu,
  Zap
} from 'lucide-react';

const PROJECTS: Project[] = [
  { id: '1', title: 'Cosmic Tech Branding', category: 'Identidad', imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop' },
  { id: '2', title: 'Urban Flow Merch', category: 'Producto', imageUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop' },
  { id: '3', title: 'Pure Oasis Web', category: 'UI/UX', imageUrl: 'https://images.unsplash.com/photo-1551288049-bbbda536ad39?q=80&w=800&auto=format&fit=crop' },
  { id: '4', title: 'Nova Logo Suite', category: 'Logo', imageUrl: 'https://images.unsplash.com/photo-1572044162444-ad60f128bde7?q=80&w=800&auto=format&fit=crop' },
];

const SERVICES: Service[] = [
  { title: 'Estrategia de Marca', description: 'Definimos tu identidad central y tu ventaja competitiva en el mercado actual.', icon: 'Palette' },
  { title: 'Identidad Visual', description: 'Logos, paletas de colores y tipografías que generan un impacto duradero.', icon: 'Layers' },
  { title: 'Diseño UI/UX', description: 'Experiencias digitales diseñadas meticulosamente para la conversión y el deleite.', icon: 'Monitor' },
];

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isChatOpen) scrollToBottom();
  }, [chatHistory, isChatOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text: input };
    setChatHistory(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const responseText = await getBrandAdvice(chatHistory.map(m => ({ role: m.role, text: m.text })), input);
    setChatHistory(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      {/* Navegación */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Logo variant="dark" />
            
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#projects" className="text-slate-600 hover:text-[#8B5CF6] font-semibold transition-colors">Portafolio</a>
              <a href="#services" className="text-slate-600 hover:text-[#8B5CF6] font-semibold transition-colors">Servicios</a>
              <a href="#about" className="text-slate-600 hover:text-[#8B5CF6] font-semibold transition-colors">Nosotros</a>
              <button className="btn-interactive bg-[#8B5CF6] text-white px-8 py-2.5 rounded-full font-bold shadow-xl shadow-indigo-500/30">
                Iniciar Proyecto
              </button>
            </div>

            <button className="md:hidden p-2 text-slate-600" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        {/* Menú Móvil */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 p-6 space-y-4 shadow-xl">
            <a href="#projects" className="block text-slate-600 font-bold" onClick={() => setMobileMenuOpen(false)}>Portafolio</a>
            <a href="#services" className="block text-slate-600 font-bold" onClick={() => setMobileMenuOpen(false)}>Servicios</a>
            <a href="#about" className="block text-slate-600 font-bold" onClick={() => setMobileMenuOpen(false)}>Nosotros</a>
            <button className="w-full bg-[#8B5CF6] text-white py-4 rounded-xl font-bold shadow-lg">Contacto Directo</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-4 relative overflow-hidden">
        {/* Decoración de fondo para resplandor */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-indigo-100/40 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-violet-100/40 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-[#8B5CF6] border border-indigo-100 font-bold text-sm shadow-sm">
              <Zap className="w-4 h-4 fill-[#8B5CF6]" />
              Agencia #1 en Diseño Dinámico 2024
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9] text-slate-900">
              Impulsa tu <br/> <span className="text-[#8B5CF6] drop-shadow-sm">Marca</span> con NITROADS.
            </h1>
            <p className="text-xl text-slate-500 max-w-lg leading-relaxed font-medium">
              Fusionamos arte audaz y estrategia analítica para crear identidades visuales que no solo se ven bien, sino que dominan el mercado.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <button className="btn-interactive bg-[#8B5CF6] text-white px-10 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-2 glow-purple border-b-4 border-indigo-700">
                Lanzar Proyecto <ChevronRight className="w-6 h-6" />
              </button>
              <button className="btn-interactive bg-white text-slate-900 px-10 py-5 rounded-2xl font-black text-lg border-2 border-slate-100 shadow-xl hover:bg-slate-50">
                Ver Showcase
              </button>
            </div>
          </div>
          
          <div className="relative animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="absolute -inset-6 bg-gradient-to-tr from-violet-600 to-indigo-600 rounded-[2.5rem] blur-3xl opacity-20"></div>
            <div className="relative overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border-[12px] border-white">
              <img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop" 
                alt="Diseño Impactante" 
                className="w-full h-auto object-cover aspect-square scale-105"
              />
            </div>
            
            {/* Tarjeta de Estadísticas Flotante */}
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2rem] shadow-2xl border border-slate-50 animate-bounce-slow glow-purple">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-green-50 text-green-600 rounded-2xl">
                  <TrendingUp className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-3xl font-black text-slate-900">+70%</div>
                  <div className="text-sm text-slate-400 font-bold uppercase tracking-wider">Impacto de Marca</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Servicios */}
      <section id="services" className="py-32 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-5xl font-black mb-6 text-slate-900">Nuestra Experiencia Core</h2>
            <p className="text-xl text-slate-500 font-medium">Soluciones de diseño personalizadas para empresas ambiciosas que buscan disrupción.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {SERVICES.map((s, idx) => (
              <div key={idx} className="bg-white p-12 rounded-[2.5rem] border border-slate-100 shadow-nitro hover:shadow-2xl hover:-translate-y-3 transition-all group cursor-default">
                <div className="w-20 h-20 bg-indigo-50 text-[#8B5CF6] rounded-3xl flex items-center justify-center mb-10 group-hover:bg-[#8B5CF6] group-hover:text-white group-hover:glow-purple transition-all duration-500">
                   {s.icon === 'Palette' && <Palette className="w-10 h-10" />}
                   {s.icon === 'Layers' && <Layers className="w-10 h-10" />}
                   {s.icon === 'Monitor' && <Monitor className="w-10 h-10" />}
                </div>
                <h3 className="text-3xl font-black mb-5 text-slate-900">{s.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium text-lg">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portafolio */}
      <section id="projects" className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-5xl font-black mb-6 text-slate-900">Obras Destacadas</h2>
              <p className="text-xl text-slate-500 font-medium">Una selección curada de experiencias visuales que definen industrias completas.</p>
            </div>
            <div className="flex gap-3">
              <button className="px-8 py-3 rounded-full border-2 border-slate-100 font-bold hover:bg-slate-50 transition-colors">Todo</button>
              <button className="px-8 py-3 rounded-full bg-[#8B5CF6] text-white font-bold shadow-lg shadow-indigo-500/20">Branding</button>
              <button className="px-8 py-3 rounded-full border-2 border-slate-100 font-bold hover:bg-slate-50 transition-colors">Digital</button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {PROJECTS.map((p) => (
              <div key={p.id} className="group relative overflow-hidden rounded-[2.5rem] bg-slate-900 shadow-2xl cursor-pointer">
                <img 
                  src={p.imageUrl} 
                  alt={p.title} 
                  className="w-full h-[500px] object-cover group-hover:scale-110 transition-transform duration-1000 opacity-90 group-hover:opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent p-12 flex flex-col justify-end transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-indigo-400 font-black text-sm tracking-[0.2em] uppercase mb-3 drop-shadow-lg">{p.category}</span>
                  <h3 className="text-white text-4xl font-black mb-6 leading-tight">{p.title}</h3>
                  <button className="w-fit px-8 py-4 bg-white text-slate-900 rounded-2xl font-black flex items-center gap-2 hover:bg-[#8B5CF6] hover:text-white transition-all shadow-xl group-hover:glow-purple">
                    Ver Proyecto <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats en Modo Oscuro */}
      <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/10 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div className="space-y-3">
              <div className="text-5xl md:text-6xl font-black text-[#8B5CF6] drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]">150+</div>
              <div className="text-slate-400 font-bold uppercase tracking-widest text-xs">Clientes Globales</div>
            </div>
            <div className="space-y-3">
              <div className="text-5xl md:text-6xl font-black text-[#8B5CF6] drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]">70%</div>
              <div className="text-slate-400 font-bold uppercase tracking-widest text-xs">Crecimiento</div>
            </div>
            <div className="space-y-3">
              <div className="text-5xl md:text-6xl font-black text-[#8B5CF6] drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]">15+</div>
              <div className="text-slate-400 font-bold uppercase tracking-widest text-xs">Premios de Oro</div>
            </div>
            <div className="space-y-3">
              <div className="text-5xl md:text-6xl font-black text-[#8B5CF6] drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]">24/7</div>
              <div className="text-slate-400 font-bold uppercase tracking-widest text-xs">Soporte Nitro</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-16">
          <div className="col-span-2 space-y-8">
            <Logo variant="dark" />
            <p className="text-slate-500 max-w-sm text-lg font-medium leading-relaxed">
              Somos un colectivo de diseñadores visionarios, estrategas y soñadores dedicados a construir las marcas del mañana.
            </p>
          </div>
          <div>
            <h4 className="font-black text-slate-900 mb-8 uppercase tracking-widest text-sm">Explora</h4>
            <ul className="space-y-5 text-slate-500 font-semibold">
              <li><a href="#" className="hover:text-[#8B5CF6] transition-colors">Casos de Éxito</a></li>
              <li><a href="#" className="hover:text-[#8B5CF6] transition-colors">Nuestro Proceso</a></li>
              <li><a href="#" className="hover:text-[#8B5CF6] transition-colors">Tarifas</a></li>
              <li><a href="#" className="hover:text-[#8B5CF6] transition-colors">Carreras</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-slate-900 mb-8 uppercase tracking-widest text-sm">Contacto</h4>
            <ul className="space-y-5 text-slate-500 font-semibold">
              <li>hola@nitroads.com</li>
              <li>Diseño 101, Estudio 5</li>
              <li>Barcelona, España</li>
              <li>+34 900 123 456</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-24 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 font-bold text-sm">
          <p>© 2024 NITROADS Agency. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[#8B5CF6] transition-colors">Behance</a>
            <a href="#" className="hover:text-[#8B5CF6] transition-colors">Dribbble</a>
            <a href="#" className="hover:text-[#8B5CF6] transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>

      {/* Asistente Flotante */}
      {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)}
          className="btn-interactive fixed bottom-10 right-10 w-20 h-20 bg-[#8B5CF6] text-white rounded-3xl shadow-[0_20px_40px_rgba(139,92,246,0.5)] flex items-center justify-center z-50 group glow-purple-lg"
        >
          <MessageSquare className="w-9 h-9" />
          <span className="absolute right-full mr-6 bg-slate-900 text-white px-5 py-3 rounded-2xl text-sm font-black opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-2xl">
            Consultar con NITRO-IA
          </span>
        </button>
      )}

      {/* UI del Chat */}
      {isChatOpen && (
        <div className="fixed bottom-10 right-10 w-[380px] md:w-[450px] h-[650px] bg-white rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.2)] z-[60] flex flex-col border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-500">
          <div className="bg-[#8B5CF6] p-8 flex justify-between items-center shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center glow-purple">
                <Logo variant="light" className="h-4 !text-[10px] !font-black !gap-1" />
              </div>
              <div>
                <h3 className="text-white font-black text-xl leading-none">NITRO-IA</h3>
                <span className="text-indigo-100 text-xs font-bold uppercase tracking-widest mt-1 inline-block">Online</span>
              </div>
            </div>
            <button onClick={() => setIsChatOpen(false)} className="text-white hover:bg-white/10 p-3 rounded-xl transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
            {chatHistory.length === 0 && (
              <div className="text-center py-12 px-6">
                <div className="w-20 h-20 bg-indigo-100 text-[#8B5CF6] rounded-3xl flex items-center justify-center mx-auto mb-6 glow-purple">
                  <Palette className="w-10 h-10" />
                </div>
                <h4 className="font-black text-slate-900 text-2xl mb-3">¿En qué podemos innovar hoy?</h4>
                <p className="text-slate-500 font-medium">Pregúntame sobre logos, naming, estrategia de color o cómo NITROADS puede elevar tu negocio.</p>
              </div>
            )}
            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-6 py-4 rounded-3xl text-sm font-medium leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-[#8B5CF6] text-white rounded-tr-none shadow-indigo-200 shadow-lg' 
                    : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none shadow-md'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-100 px-6 py-4 rounded-3xl rounded-tl-none flex gap-2 shadow-md">
                  <div className="w-2 h-2 bg-indigo-300 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-indigo-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-indigo-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-6 bg-white border-t border-slate-100 flex gap-3">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu consulta creativa..."
              className="flex-1 px-6 py-4 bg-slate-100 rounded-2xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-indigo-50 transition-all border-none"
            />
            <button 
              type="submit"
              disabled={isLoading || !input.trim()}
              className="w-14 h-14 bg-[#8B5CF6] text-white rounded-2xl flex items-center justify-center disabled:opacity-50 hover:bg-indigo-700 transition-all shadow-xl hover:scale-105 active:scale-95 glow-purple"
            >
              <Send className="w-6 h-6" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
