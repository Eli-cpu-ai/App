
import React from 'react';

// --- SVG Icon Components ---
const Logo = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-cyan-400">
    <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

const ZapIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const InfinityIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.25 10.75L16.5 7.5M13.25 10.75L16.5 14M10.75 10.75L7.5 7.5M10.75 10.75L7.5 14m9-1.5c-1.12 0-2.16.54-2.75 1.375C13.16 12.54 12.12 12 11 12c-1.12 0-2.16.54-2.75 1.375C7.66 12.54 6.62 12 5.5 12c-1.93 0-3.5 2.02-3.5 4.5s1.57 4.5 3.5 4.5c1.12 0 2.16-.54 2.75-1.375C8.84 18.46 9.88 19 11 19c1.12 0 2.16-.54 2.75-1.375C14.34 18.46 15.38 19 16.5 19c1.93 0 3.5-2.02 3.5-4.5s-1.57-4.5-3.5-4.5z" />
    </svg>
);

const GlobeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.707 4.5h8.586M7.707 4.5L5.053 7.153M7.707 4.5l2.647-2.646M16.293 4.5l2.647 2.646m-2.647-2.646l-2.647-2.646M11 21v-5.5a2.5 2.5 0 015 0V21" />
    </svg>
);


// --- FeatureCard Component ---
interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
    <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-cyan-400 transition-colors duration-300">
        <div className="mb-4">{icon}</div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-slate-400">{description}</p>
    </div>
);

// --- Main App Component ---
const App: React.FC = () => {
    return (
        <div className="min-h-screen bg-slate-900 overflow-x-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-grid-slate-700/[0.2] [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)]"></div>
            <div className="absolute top-0 right-0 w-[80rem] h-[80rem] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle_at_center,_rgba(0,190,255,0.15)_0%,_transparent_50%)]"></div>
            
            <div className="relative z-10">
                {/* --- Header --- */}
                <header className="py-4 px-4 md:px-8">
                    <div className="container mx-auto flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <Logo />
                            <span className="text-xl font-bold text-white">MozVPN</span>
                        </div>
                        <a href="#" className="bg-white text-slate-900 font-semibold px-4 py-2 rounded-md hover:bg-cyan-300 transition-colors duration-300 text-sm">
                            Obter Acesso
                        </a>
                    </div>
                </header>

                {/* --- Hero Section --- */}
                <main className="container mx-auto px-4 md:px-8 text-center pt-20 md:pt-32 pb-24">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
                        VPN Gratuita, Rápida <br /> e <span className="text-cyan-400">Sem Limites</span>.
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-8">
                        Navegue na internet com total liberdade e segurança. Proteja sua privacidade com nossa VPN de alta velocidade, totalmente gratuita.
                    </p>
                    <button className="bg-cyan-500 text-white font-bold px-8 py-4 rounded-lg hover:bg-cyan-400 transition-transform duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                        Download Gratuito
                    </button>
                </main>

                {/* --- Features Section --- */}
                <section id="features" className="py-20">
                    <div className="container mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <FeatureCard 
                                icon={<LockIcon />} 
                                title="Segurança Robusta"
                                description="Criptografia de ponta para manter seus dados seguros e sua identidade anônima."
                            />
                            <FeatureCard 
                                icon={<ZapIcon />} 
                                title="Velocidade Extrema"
                                description="Servidores otimizados para garantir uma conexão rápida e estável para streaming e downloads."
                            />
                            <FeatureCard 
                                icon={<InfinityIcon />} 
                                title="Dados Ilimitados"
                                description="Use o quanto quiser, sem restrições de banda ou limites de dados. A liberdade é total."
                            />
                            <FeatureCard 
                                icon={<GlobeIcon />} 
                                title="Rede Global"
                                description="Acesse conteúdo de qualquer lugar do mundo com nossa vasta rede de servidores globais."
                            />
                        </div>
                    </div>
                </section>
                
                {/* --- How It Works Section --- */}
                <section className="py-20">
                    <div className="container mx-auto px-4 md:px-8 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Comece em 3 Passos Simples</h2>
                        <p className="max-w-xl mx-auto text-slate-400 mb-12">É rápido e fácil proteger sua vida digital.</p>
                        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
                            <div className="flex items-center gap-4 max-w-xs text-left">
                                <div className="text-5xl font-extrabold text-cyan-400/30">1</div>
                                <div>
                                    <h3 className="text-xl font-semibold text-white">Download</h3>
                                    <p className="text-slate-400">Baixe nosso aplicativo para seu dispositivo.</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 max-w-xs text-left">
                                <div className="text-5xl font-extrabold text-cyan-400/50">2</div>
                                <div>
                                    <h3 className="text-xl font-semibold text-white">Conecte-se</h3>
                                    <p className="text-slate-400">Escolha um servidor e conecte-se com um clique.</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 max-w-xs text-left">
                                <div className="text-5xl font-extrabold text-cyan-400/70">3</div>
                                <div>
                                    <h3 className="text-xl font-semibold text-white">Navegue</h3>
                                    <p className="text-slate-400">Aproveite a internet com segurança e privacidade.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- Map Section --- */}
                 <section className="py-20">
                    <div className="container mx-auto px-4 md:px-8 text-center">
                         <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nossa Rede Global</h2>
                         <p className="max-w-xl mx-auto text-slate-400 mb-12">Conecte-se a servidores em dezenas de países para a melhor experiência online.</p>
                         <div className="relative max-w-5xl mx-auto">
                            <img src="https://picsum.photos/seed/worldmap/1200/600" alt="Mapa do mundo com pontos de conexão" className="w-full h-auto rounded-lg opacity-20" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-16 h-16 bg-cyan-500 rounded-full animate-ping opacity-75"></div>
                            </div>
                         </div>
                    </div>
                 </section>

                {/* --- Footer --- */}
                <footer className="border-t border-slate-800 mt-20">
                    <div className="container mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                        <p className="text-slate-500 text-sm">&copy; {new Date().getFullYear()} MozVPN. Todos os direitos reservados.</p>
                        <div className="flex gap-6 mt-4 md:mt-0">
                            <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">Termos</a>
                            <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">Privacidade</a>
                            <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">Contato</a>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default App;
