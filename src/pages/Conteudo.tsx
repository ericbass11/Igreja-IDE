import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, FileText, Download, BookOpen, Newspaper, ArrowRight, Play } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Modal } from '@/src/components/ui/Modal';

const TABS = [
  { id: 'palavras', label: 'Mensagens', icon: FileText },
  { id: 'noticias', label: 'Notícias', icon: Newspaper },
  { id: 'leituras', label: 'Planos de Leitura', icon: BookOpen },
  { id: 'downloads', label: 'Downloads', icon: Download },
];

export function Conteudo() {
  const [activeTab, setActiveTab] = useState('palavras');
  const [selectedItem, setSelectedItem] = useState<any>(null);

  return (
    <div className="flex flex-col bg-black min-h-screen">
      {/* Hero */}
      <section className="pt-48 pb-24 border-b border-white/10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <span className="text-white/50 font-bold tracking-[0.2em] uppercase text-xs mb-8 block">Hub de Conteúdo</span>
            <h1 className="text-6xl md:text-8xl font-display font-black leading-[0.85] tracking-tighter uppercase mb-8">
              Recursos & <br /> Materiais
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-medium max-w-2xl">
              Acesse palavras, devocionais, notícias da comunidade e materiais para o seu crescimento espiritual.
            </p>
          </div>
        </div>
      </section>

      {/* Content Area */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Sidebar */}
            <div className="w-full lg:w-64 flex flex-col gap-12 shrink-0">
              <div className="flex flex-col gap-4">
                <h3 className="font-display font-black tracking-tighter uppercase text-white mb-2">Categorias</h3>
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-4 px-0 py-3 text-xs font-bold tracking-[0.1em] uppercase transition-all text-left border-b",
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

              <div className="flex flex-col gap-4">
                <h3 className="font-display font-black tracking-tighter uppercase text-white mb-2">Buscar</h3>
                <div className="relative">
                  <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input 
                    type="text" 
                    placeholder="PESQUISAR..." 
                    className="w-full bg-transparent border-b border-white/20 pl-8 pr-4 py-3 text-xs font-bold tracking-[0.1em] uppercase text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="font-display font-black tracking-tighter uppercase text-white mb-2">Filtros</h3>
                <div className="flex flex-wrap gap-2">
                  {['Família', 'Fé', 'Propósito', 'Jovens', 'Liderança'].map((tag) => (
                    <button key={tag} className="px-4 py-2 border border-white/20 text-[10px] font-bold tracking-[0.2em] uppercase text-white/60 hover:text-white hover:bg-white/5 transition-colors">
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {activeTab === 'palavras' && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                  {[1, 2, 3, 4].map((i) => (
                    <div 
                      key={i} 
                      className="group flex flex-col cursor-pointer"
                      onClick={() => setSelectedItem({ type: 'mensagem', data: { id: i, title: 'O Poder da Graça na Família Moderna', preacher: 'Pr. João Silva', date: '12 Mar 2024', image: `https://picsum.photos/seed/msg${i}/800/600` } })}
                    >
                      <div className="relative aspect-video overflow-hidden bg-zinc-900 mb-6">
                        <img 
                          src={`https://picsum.photos/seed/msg${i}/800/600`} 
                          alt="Message" 
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex items-center gap-3 text-[10px] font-bold tracking-[0.2em] uppercase text-white/40 mb-3">
                        <span>12 Mar 2024</span>
                        <span className="w-1 h-1 rounded-full bg-white/20" />
                        <span className="text-white">Pr. João Silva</span>
                      </div>
                      <h3 className="text-2xl font-display font-black tracking-tighter uppercase text-white mb-3">
                        O Poder da Graça na Família Moderna
                      </h3>
                      <p className="text-white/60 text-sm leading-relaxed font-medium mb-6 line-clamp-3">
                        Nesta mensagem, exploramos como a graça de Deus pode transformar os relacionamentos familiares e trazer cura para feridas do passado.
                      </p>
                      <div className="flex items-center gap-2 text-white text-xs font-bold tracking-[0.1em] uppercase mt-auto">
                        Ler Mensagem
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'noticias' && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-12"
                >
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="group flex flex-col md:flex-row gap-8 border-b border-white/10 pb-12 last:border-0">
                      <div className="w-full md:w-72 aspect-video md:aspect-square shrink-0 bg-zinc-900 overflow-hidden">
                        <img 
                          src={`https://picsum.photos/seed/news${i}/600/600`} 
                          alt="News" 
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex flex-col justify-center">
                        <span className="text-white/50 font-bold tracking-[0.2em] uppercase text-[10px] mb-3">Comunicado • Há 2 dias</span>
                        <h3 className="text-3xl font-display font-black tracking-tighter uppercase text-white mb-4">
                          Conferência de Jovens 2024
                        </h3>
                        <p className="text-white/60 text-base leading-relaxed font-medium mb-6">
                          Prepare-se para três dias de imersão, adoração e palavra. As inscrições já estão abertas e as vagas são limitadas. Garanta seu lugar.
                        </p>
                        <button 
                          onClick={() => setSelectedItem({ type: 'noticia', data: { id: i, title: 'Conferência de Jovens 2024', date: 'Há 2 dias', image: `https://picsum.photos/seed/news${i}/600/600` } })}
                          className="text-xs font-bold tracking-[0.1em] uppercase text-white flex items-center gap-2 hover:text-white/70 transition-colors self-start"
                        >
                          Ler Mais
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'downloads' && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {[
                    { title: 'E-book: Fundamentos da Fé', type: 'PDF', size: '2.4 MB' },
                    { title: 'Manual do Líder de Célula', type: 'PDF', size: '5.1 MB' },
                    { title: 'Estudo: Série Romanos', type: 'PDF', size: '1.2 MB' },
                    { title: 'Wallpapers IDE', type: 'ZIP', size: '15 MB' },
                  ].map((item, i) => (
                    <div key={i} className="p-8 border border-white/10 hover:bg-white/5 transition-colors group flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-white/5 flex items-center justify-center text-white shrink-0">
                          <FileText className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-display font-black tracking-tighter uppercase text-white mb-1">{item.title}</h4>
                          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-white/40">
                            <span>{item.type}</span>
                            <span className="w-1 h-1 rounded-full bg-white/20" />
                            <span>{item.size}</span>
                          </div>
                        </div>
                      </div>
                      <button className="w-12 h-12 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors shrink-0">
                        <Download className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'leituras' && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-12"
                >
                  <div className="bg-zinc-900 p-12 border border-white/10">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                      <div className="flex-1">
                        <span className="inline-block px-4 py-2 border border-white/20 text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-6">Plano Atual</span>
                        <h3 className="text-4xl font-display font-black tracking-tighter uppercase text-white mb-4">Lendo os Evangelhos em 30 Dias</h3>
                        <p className="text-white/60 text-base font-medium mb-8 max-w-xl">Um mergulho profundo na vida e ministério de Jesus através dos quatro evangelhos.</p>
                        
                        <div className="w-full bg-black h-2 mb-3">
                          <div className="bg-white h-2" style={{ width: '45%' }} />
                        </div>
                        <div className="flex justify-between text-[10px] font-bold tracking-[0.2em] uppercase text-white/50">
                          <span>Dia 14 de 30</span>
                          <span>45% Concluído</span>
                        </div>
                      </div>
                      <button className="px-8 py-4 bg-white text-black text-xs font-bold tracking-[0.1em] uppercase hover:bg-white/90 transition-colors shrink-0">
                        Continuar
                      </button>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-display font-black tracking-tighter uppercase text-white mb-6 text-2xl">Outros Planos</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {[
                        { title: 'Provérbios: Sabedoria Diária', days: 31 },
                        { title: 'A Jornada de Paulo', days: 14 },
                        { title: 'Salmos de Esperança', days: 7 },
                      ].map((plan, i) => (
                        <div key={i} className="p-8 border border-white/10 hover:bg-white/5 transition-colors cursor-pointer flex flex-col gap-4">
                          <BookOpen className="w-8 h-8 text-white" />
                          <div>
                            <h5 className="font-display font-black tracking-tighter uppercase text-white text-xl mb-1">{plan.title}</h5>
                            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/50">{plan.days} dias</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Modal de Detalhes */}
      <Modal isOpen={!!selectedItem} onClose={() => setSelectedItem(null)}>
        {selectedItem?.type === 'mensagem' && (
          <div className="flex flex-col">
            <div className="relative aspect-video bg-black">
              <img src={selectedItem.data.image} alt={selectedItem.data.title} className="w-full h-full object-cover opacity-50 grayscale" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-black cursor-pointer hover:scale-105 transition-transform">
                  <Play className="w-8 h-8 ml-2" />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent pointer-events-none" />
            </div>
            <div className="p-8 md:p-12 -mt-12 relative z-10">
              <div className="flex items-center gap-3 text-[10px] font-bold tracking-[0.2em] uppercase text-white/40 mb-4">
                <span>{selectedItem.data.date}</span>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span className="text-white">{selectedItem.data.preacher}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-black tracking-tighter uppercase text-white mb-8">
                {selectedItem.data.title}
              </h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-white/70 leading-relaxed font-medium mb-6">
                  Nesta mensagem, exploramos como a graça de Deus pode transformar os relacionamentos familiares e trazer cura para feridas do passado. Acompanhe a leitura em Efésios 2:8-9 e descubra o verdadeiro significado do favor imerecido.
                </p>
                <h3 className="text-xl font-display font-black tracking-tighter uppercase text-white mt-8 mb-4">Tópicos da Mensagem</h3>
                <ul className="list-disc list-inside text-white/70 leading-relaxed font-medium space-y-2 mb-8">
                  <li>A definição bíblica de graça</li>
                  <li>Como aplicar a graça no casamento</li>
                  <li>Estendendo graça aos filhos</li>
                  <li>O perdão como evidência da graça</li>
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-8 border-t border-white/10">
                <button className="flex-1 py-4 bg-white text-black text-xs font-bold tracking-[0.1em] uppercase hover:bg-white/90 transition-colors flex items-center justify-center gap-2">
                  <FileText className="w-4 h-4" />
                  Baixar Esboço
                </button>
                <button className="flex-1 py-4 border border-white/20 text-white text-xs font-bold tracking-[0.1em] uppercase hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Baixar Áudio
                </button>
              </div>
            </div>
          </div>
        )}
        {selectedItem?.type === 'noticia' && (
          <div className="flex flex-col">
            <div className="relative aspect-video bg-black">
              <img src={selectedItem.data.image} alt={selectedItem.data.title} className="w-full h-full object-cover opacity-50 grayscale" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />
            </div>
            <div className="p-8 md:p-12 -mt-12 relative z-10">
              <div className="inline-block px-4 py-2 bg-black text-white text-[10px] font-bold tracking-[0.2em] uppercase border border-white/10 mb-6">
                Comunicado • {selectedItem.data.date}
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-black tracking-tighter uppercase text-white mb-8">
                {selectedItem.data.title}
              </h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-white/70 leading-relaxed font-medium mb-6">
                  Prepare-se para três dias de imersão, adoração e palavra. As inscrições já estão abertas e as vagas são limitadas. Garanta seu lugar.
                </p>
                <p className="text-white/70 leading-relaxed font-medium mb-6">
                  A Conferência de Jovens deste ano trará o tema "Despertar". Teremos convidados especiais, workshops práticos e momentos intensos de busca pelo Espírito Santo. Não fique de fora do que Deus vai fazer nestes dias.
                </p>
                <h3 className="text-xl font-display font-black tracking-tighter uppercase text-white mt-8 mb-4">Informações Importantes</h3>
                <ul className="list-disc list-inside text-white/70 leading-relaxed font-medium space-y-2 mb-8">
                  <li>Data: 15 a 17 de Novembro</li>
                  <li>Local: Campus Principal</li>
                  <li>Valor: R$ 50,00 (1º Lote)</li>
                </ul>
              </div>
              <button className="w-full md:w-auto px-12 py-5 bg-white text-black text-xs font-bold tracking-[0.1em] uppercase hover:bg-white/90 transition-colors mt-4">
                Garantir Minha Vaga
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
