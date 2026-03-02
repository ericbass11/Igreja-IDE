import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Heart, MessageSquare, MapPin, Clock, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const TABS = [
  { id: 'agenda', label: 'Agenda e Eventos', icon: Calendar },
  { id: 'grupos', label: 'Grupos Pequenos', icon: Users },
  { id: 'oracao', label: 'Pedido de Oração', icon: Heart },
  { id: 'voluntariado', label: 'Voluntariado', icon: MessageSquare },
];

export function Participe() {
  const [activeTab, setActiveTab] = useState('agenda');

  return (
    <div className="flex flex-col bg-black min-h-screen">
      {/* Hero */}
      <section className="pt-48 pb-24 border-b border-white/10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <span className="text-white/50 font-bold tracking-[0.2em] uppercase text-xs mb-8 block">Engajamento</span>
            <h1 className="text-6xl md:text-8xl font-display font-black leading-[0.85] tracking-tighter uppercase mb-8">
              Faça <br /> Parte
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-medium max-w-2xl">
              Não fomos chamados para caminhar sozinhos. Descubra como você pode se conectar, servir e crescer em nossa comunidade.
            </p>
          </div>
        </div>
      </section>

      {/* Content Area */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Sidebar Navigation */}
            <div className="w-full lg:w-64 flex flex-col gap-4 shrink-0">
              <h3 className="font-display font-black tracking-tighter uppercase text-white mb-4">Navegação</h3>
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-4 px-0 py-4 text-xs font-bold tracking-[0.1em] uppercase transition-all text-left border-b",
                    activeTab === tab.id 
                      ? "text-white border-white" 
                      : "text-white/40 border-white/10 hover:text-white"
                  )}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {activeTab === 'agenda' && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-12"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-4xl font-display font-black tracking-tighter uppercase text-white">Próximos Eventos</h2>
                    <div className="flex gap-4">
                      <button className="text-xs font-bold tracking-[0.1em] uppercase text-white border-b border-white pb-1">Este Mês</button>
                      <button className="text-xs font-bold tracking-[0.1em] uppercase text-white/40 hover:text-white transition-colors pb-1">Próximo Mês</button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-12">
                    {[
                      { title: 'Conferência de Mulheres', date: '15 a 17 de Maio', time: '19:30', location: 'Templo Principal', img: 'https://picsum.photos/seed/evento1/800/400' },
                      { title: 'Acampamento Jovem', date: '12 a 14 de Julho', time: 'Saída às 18:00', location: 'Sítio Recanto', img: 'https://picsum.photos/seed/evento2/800/400' },
                      { title: 'Seminário de Finanças', date: '25 de Agosto', time: '09:00 às 17:00', location: 'Salão Anexo', img: 'https://picsum.photos/seed/evento3/800/400' },
                    ].map((evento, i) => (
                      <div key={i} className="group flex flex-col md:flex-row gap-8 border-b border-white/10 pb-12 last:border-0">
                        <div className="w-full md:w-72 aspect-video md:aspect-square shrink-0 bg-zinc-900 overflow-hidden">
                          <img 
                            src={evento.img} 
                            alt={evento.title} 
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex flex-col justify-center flex-1">
                          <h3 className="text-3xl font-display font-black tracking-tighter uppercase text-white mb-6">
                            {evento.title}
                          </h3>
                          <div className="flex flex-col gap-4 mb-8">
                            <div className="flex items-center gap-4 text-white/60 text-sm font-medium">
                              <Calendar className="w-4 h-4 text-white" />
                              <span>{evento.date}</span>
                            </div>
                            <div className="flex items-center gap-4 text-white/60 text-sm font-medium">
                              <Clock className="w-4 h-4 text-white" />
                              <span>{evento.time}</span>
                            </div>
                            <div className="flex items-center gap-4 text-white/60 text-sm font-medium">
                              <MapPin className="w-4 h-4 text-white" />
                              <span>{evento.location}</span>
                            </div>
                          </div>
                          <button className="w-full sm:w-auto px-8 py-4 border border-white/20 hover:bg-white hover:text-black text-white text-xs font-bold tracking-[0.1em] uppercase transition-colors flex items-center justify-center gap-2 self-start">
                            Inscrever-se
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'grupos' && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-12"
                >
                  <div className="bg-zinc-900 p-12 border border-white/10">
                    <h2 className="text-4xl font-display font-black tracking-tighter uppercase text-white mb-6">Encontre uma Célula</h2>
                    <p className="text-white/70 text-base leading-relaxed font-medium mb-8 max-w-2xl">
                      Células são pequenos grupos que se reúnem semanalmente nas casas para comunhão, estudo da palavra e oração. É o melhor lugar para fazer amigos e crescer espiritualmente.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex-1 relative">
                        <MapPin className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <input 
                          type="text" 
                          placeholder="DIGITE SEU BAIRRO OU CEP" 
                          className="w-full bg-transparent border-b border-white/20 pl-8 pr-4 py-4 text-xs font-bold tracking-[0.1em] uppercase text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
                        />
                      </div>
                      <button className="px-8 py-4 bg-white text-black text-xs font-bold tracking-[0.1em] uppercase hover:bg-white/90 transition-colors shrink-0">
                        Buscar
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { name: 'Célula Esperança', leader: 'João e Maria', neighborhood: 'Centro', day: 'Quinta-feira, 20h', type: 'Mista' },
                      { name: 'Célula Jovem', leader: 'Lucas', neighborhood: 'Jardim América', day: 'Sábado, 17h', type: 'Jovens' },
                      { name: 'Célula Mulheres de Fé', leader: 'Pra. Ana', neighborhood: 'Vila Nova', day: 'Terça-feira, 19h30', type: 'Mulheres' },
                      { name: 'Célula Casais', leader: 'Carlos e Marta', neighborhood: 'Bela Vista', day: 'Sexta-feira, 20h', type: 'Casais' },
                    ].map((celula, i) => (
                      <div key={i} className="p-8 border border-white/10 hover:bg-white/5 transition-colors flex flex-col gap-6">
                        <div className="flex items-center justify-between">
                          <h3 className="text-2xl font-display font-black tracking-tighter uppercase text-white">{celula.name}</h3>
                          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/40">{celula.type}</span>
                        </div>
                        <div className="flex flex-col gap-4 text-sm font-medium text-white/60">
                          <div className="flex items-center gap-4">
                            <Users className="w-4 h-4 text-white" />
                            <span>Líderes: {celula.leader}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <MapPin className="w-4 h-4 text-white" />
                            <span>Bairro: {celula.neighborhood}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <Clock className="w-4 h-4 text-white" />
                            <span>{celula.day}</span>
                          </div>
                        </div>
                        <button className="mt-4 w-full py-4 border border-white/20 hover:bg-white hover:text-black text-white text-xs font-bold tracking-[0.1em] uppercase transition-colors">
                          Entrar em Contato
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'oracao' && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-8"
                >
                  <div className="bg-zinc-900 p-12 border border-white/10 max-w-2xl mx-auto w-full">
                    <div className="flex flex-col items-center text-center gap-6 mb-12">
                      <Heart className="w-12 h-12 text-white" />
                      <h2 className="text-4xl font-display font-black tracking-tighter uppercase text-white">Como podemos orar por você?</h2>
                      <p className="text-white/60 text-base font-medium leading-relaxed">
                        Nossa equipe de intercessão está pronta para orar pelos seus pedidos. Seus dados serão mantidos em sigilo.
                      </p>
                    </div>

                    <form className="flex flex-col gap-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="flex flex-col gap-2">
                          <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/80">Nome (Opcional)</label>
                          <input 
                            type="text" 
                            className="bg-transparent border-b border-white/20 px-0 py-3 text-sm text-white focus:outline-none focus:border-white transition-colors"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/80">Telefone (Opcional)</label>
                          <input 
                            type="tel" 
                            className="bg-transparent border-b border-white/20 px-0 py-3 text-sm text-white focus:outline-none focus:border-white transition-colors"
                          />
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/80">Seu Pedido de Oração *</label>
                        <textarea 
                          rows={5}
                          required
                          className="bg-transparent border-b border-white/20 px-0 py-3 text-sm text-white focus:outline-none focus:border-white transition-colors resize-none"
                          placeholder="Escreva seu pedido aqui..."
                        />
                      </div>

                      <div className="flex items-center gap-4">
                        <input type="checkbox" id="anonimo" className="w-4 h-4 rounded-none border-white/20 bg-transparent text-white focus:ring-0 focus:ring-offset-0" />
                        <label htmlFor="anonimo" className="text-xs font-bold tracking-wider uppercase text-white/60">Desejo manter este pedido anônimo</label>
                      </div>

                      <button type="submit" className="w-full py-5 bg-white text-black text-xs font-bold tracking-[0.1em] uppercase hover:bg-white/90 transition-colors mt-4">
                        Enviar Pedido
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}

              {activeTab === 'voluntariado' && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-12"
                >
                  <div className="bg-zinc-900 p-12 border border-white/10">
                    <h2 className="text-4xl font-display font-black tracking-tighter uppercase text-white mb-6">Seja Voluntário</h2>
                    <p className="text-white/70 text-base leading-relaxed font-medium max-w-2xl">
                      Use seus dons e talentos para servir a Deus e às pessoas. Temos diversas áreas onde você pode atuar e fazer a diferença.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { title: 'Recepção', desc: 'Receba as pessoas com alegria e as ajude a se sentirem em casa.' },
                      { title: 'Louvor', desc: 'Use seu talento musical para conduzir a igreja em adoração.' },
                      { title: 'Kids', desc: 'Ensine a palavra de Deus para as crianças de forma divertida.' },
                      { title: 'Mídia', desc: 'Atue na transmissão, fotografia, vídeo e redes sociais.' },
                    ].map((area, i) => (
                      <div key={i} className="p-8 border border-white/10 hover:bg-white/5 transition-colors flex flex-col gap-4">
                        <h3 className="text-2xl font-display font-black tracking-tighter uppercase text-white">{area.title}</h3>
                        <p className="text-white/60 text-sm font-medium leading-relaxed mb-4">{area.desc}</p>
                        <button className="mt-auto text-xs font-bold tracking-[0.1em] uppercase text-white flex items-center gap-2 hover:text-white/70 transition-colors">
                          Quero Servir
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
