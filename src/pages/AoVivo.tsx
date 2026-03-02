import { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Users, MessageCircle, Share2, Calendar } from 'lucide-react';

export function AoVivo() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="flex flex-col bg-black min-h-screen">
      {/* Hero / Player */}
      <section className="pt-32 pb-24 border-b border-white/10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Player Area */}
            <div className="flex-1 flex flex-col gap-8">
              <div className="relative aspect-video bg-zinc-900 overflow-hidden border border-white/10">
                {isPlaying ? (
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1&mute=0"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img 
                      src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2073&auto=format&fit=crop" 
                      alt="Live Stream" 
                      className="w-full h-full object-cover opacity-40 grayscale"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                    <div className="absolute flex flex-col items-center gap-6">
                      <button 
                        onClick={() => setIsPlaying(true)}
                        className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-black transition-transform hover:scale-105"
                      >
                        <Play className="w-10 h-10 ml-2" />
                      </button>
                      <span className="text-white font-bold tracking-[0.2em] uppercase text-xs">Culto de Celebração</span>
                    </div>
                  </div>
                )}
                
                {/* Live Badge */}
                {!isPlaying && (
                  <div className="absolute top-6 left-6 flex items-center gap-3 px-4 py-2 bg-red-600 text-white text-xs font-bold tracking-[0.2em] uppercase">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    Ao Vivo
                  </div>
                )}
                
                {/* Viewers */}
                {!isPlaying && (
                  <div className="absolute top-6 right-6 flex items-center gap-2 px-4 py-2 bg-black/50 backdrop-blur-md text-white text-xs font-bold tracking-wider border border-white/10">
                    <Users className="w-4 h-4" />
                    1.2k assistindo
                  </div>
                )}
              </div>

              {/* Info & Actions */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div>
                  <h1 className="text-4xl md:text-5xl font-display font-black tracking-tighter uppercase text-white mb-2">Culto de Celebração</h1>
                  <p className="text-white/60 font-medium">Pr. João Silva • Série: O Poder da Graça</p>
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-4 border border-white/20 hover:bg-white/5 text-white text-xs font-bold tracking-[0.1em] uppercase transition-colors">
                    <Share2 className="w-4 h-4" />
                    Compartilhar
                  </button>
                  <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-4 bg-white text-black text-xs font-bold tracking-[0.1em] uppercase hover:bg-white/90 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    Pedido de Oração
                  </button>
                </div>
              </div>
            </div>

            {/* Chat / Interaction Sidebar */}
            <div className="w-full lg:w-[400px] flex flex-col gap-4 shrink-0 h-[600px] lg:h-auto">
              <div className="bg-zinc-900/50 border border-white/10 flex flex-col h-full">
                <div className="p-6 border-b border-white/10 flex items-center justify-between">
                  <h3 className="font-display font-black tracking-tighter uppercase text-xl text-white">Chat ao Vivo</h3>
                  <span className="text-xs font-bold tracking-wider uppercase text-white/40">Regras</span>
                </div>
                
                <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6">
                  {/* Chat Messages Placeholder */}
                  {[
                    { name: 'Maria Santos', msg: 'Amém! Glória a Deus!', time: '18:45' },
                    { name: 'Pedro Alves', msg: 'Palavra abençoada pastor.', time: '18:46' },
                    { name: 'Ana Costa', msg: 'Assistindo de São Paulo 🙏', time: '18:47' },
                    { name: 'Lucas Ferreira', msg: 'Deus é fiel.', time: '18:48' },
                  ].map((chat, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <div className="flex items-baseline gap-3">
                        <span className="text-sm font-bold text-white">{chat.name}</span>
                        <span className="text-[10px] font-medium text-white/40">{chat.time}</span>
                      </div>
                      <p className="text-sm text-white/70 font-medium">{chat.msg}</p>
                    </div>
                  ))}
                </div>
                
                <div className="p-6 border-t border-white/10">
                  <div className="flex items-center gap-4">
                    <input 
                      type="text" 
                      placeholder="DIGA ALGO..." 
                      className="flex-1 bg-transparent border-b border-white/20 px-0 py-3 text-sm font-medium text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
                    />
                    <button className="w-12 h-12 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Próximas Transmissões */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex items-center gap-4 mb-12">
            <Calendar className="w-8 h-8 text-white" />
            <h2 className="text-4xl font-display font-black tracking-tighter uppercase text-white">Próximas Transmissões</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Culto de Ensino', date: 'Quarta, 20h', type: 'Estudo Bíblico' },
              { title: 'Rede de Jovens', date: 'Sábado, 19h30', type: 'Juventude' },
              { title: 'Culto da Família', date: 'Domingo, 10h', type: 'Celebração' },
            ].map((item, i) => (
              <div key={i} className="p-8 border border-white/10 hover:bg-white/5 transition-colors flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider uppercase text-white/60">{item.type}</span>
                  <span className="text-sm font-medium text-white/40">{item.date}</span>
                </div>
                <h3 className="text-2xl font-display font-black tracking-tighter uppercase text-white">{item.title}</h3>
                <button className="text-xs font-bold tracking-[0.1em] uppercase text-white flex items-center gap-2 hover:text-white/70 transition-colors mt-auto">
                  Definir Lembrete
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
