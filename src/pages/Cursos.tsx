import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';
import { Modal } from '@/src/components/ui/Modal';

const CURSOS = [
  {
    id: 1,
    title: 'Fundamentos da Fé Cristã',
    instructor: 'Pr. João Silva',
    duration: '8 Semanas',
    modules: 4,
    level: 'Iniciante',
    image: 'https://picsum.photos/seed/curso1/800/600',
    description: 'Um curso essencial para quem está começando sua caminhada com Cristo. Aprenda as bases da fé, a importância da oração e como ler a Bíblia.',
  },
  {
    id: 2,
    title: 'Liderança de Célula',
    instructor: 'Pra. Maria Souza',
    duration: '12 Semanas',
    modules: 6,
    level: 'Intermediário',
    image: 'https://picsum.photos/seed/curso2/800/600',
    description: 'Capacitação completa para futuros líderes de grupos pequenos. Desenvolva habilidades de pastoreio, aconselhamento e condução de reuniões.',
  },
  {
    id: 3,
    title: 'Teologia Sistemática I',
    instructor: 'Pr. Carlos Mendes',
    duration: '16 Semanas',
    modules: 8,
    level: 'Avançado',
    image: 'https://picsum.photos/seed/curso3/800/600',
    description: 'Estudo aprofundado das principais doutrinas cristãs: Deus, Cristo, Espírito Santo e a Salvação. Recomendado para líderes e professores.',
  }
];

export function Cursos() {
  const [selectedCurso, setSelectedCurso] = useState<typeof CURSOS[0] | null>(null);

  return (
    <div className="flex flex-col bg-black min-h-screen">
      {/* Hero */}
      <section className="pt-48 pb-24 border-b border-white/10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <span className="text-white/50 font-bold tracking-[0.2em] uppercase text-xs mb-8 block">Educação Cristã</span>
            <h1 className="text-6xl md:text-8xl font-display font-black leading-[0.85] tracking-tighter uppercase mb-8">
              Cursos <br /> IDE
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-medium max-w-2xl">
              Equipando os santos para a obra do ministério. Escolha um curso e aprofunde seu conhecimento na Palavra de Deus.
            </p>
          </div>
        </div>
      </section>

      {/* Course List */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {CURSOS.map((curso, i) => (
              <motion.div 
                key={curso.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900 mb-8">
                  <img 
                    src={curso.image} 
                    alt={curso.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 px-4 py-2 bg-black/80 backdrop-blur-md text-[10px] font-bold tracking-[0.2em] uppercase text-white border border-white/10">
                    {curso.level}
                  </div>
                </div>
                
                <div className="flex flex-col flex-1">
                  <h3 className="text-3xl font-display font-black tracking-tighter uppercase text-white mb-2">
                    {curso.title}
                  </h3>
                  <p className="text-white/50 text-xs font-bold tracking-wider uppercase mb-6">{curso.instructor}</p>
                  
                  <p className="text-white/70 text-sm leading-relaxed font-medium mb-8 flex-1">
                    {curso.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8 pt-6 border-t border-white/10">
                    <div className="flex items-center gap-3 text-white/60 text-sm font-medium">
                      <Clock className="w-4 h-4" />
                      <span>{curso.duration}</span>
                    </div>
                    <div className="flex items-center gap-3 text-white/60 text-sm font-medium">
                      <BookOpen className="w-4 h-4" />
                      <span>{curso.modules} Módulos</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => setSelectedCurso(curso)}
                    className="w-full py-5 border border-white/20 hover:bg-white hover:text-black text-white text-xs font-bold tracking-[0.1em] uppercase transition-colors flex items-center justify-center gap-2"
                  >
                    Ver Detalhes
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-12 md:p-24 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10">
            <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase mb-6">
              Área do <br /> Aluno
            </h2>
            <p className="text-white/70 text-lg leading-relaxed font-medium mb-12">
              Já está matriculado em algum curso? Acesse a plataforma de ensino para continuar seus estudos, baixar materiais e interagir com os professores.
            </p>
            <button className="px-8 py-5 bg-white text-black text-xs font-bold tracking-[0.1em] uppercase hover:bg-white/90 transition-colors self-start">
              ACESSAR PLATAFORMA
            </button>
          </div>
          <div className="relative h-[400px] md:h-auto bg-zinc-900">
            <img 
              src="https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=2070&auto=format&fit=crop" 
              alt="Student Area" 
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-60"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Modal de Detalhes do Curso */}
      <Modal isOpen={!!selectedCurso} onClose={() => setSelectedCurso(null)}>
        {selectedCurso && (
          <div className="flex flex-col">
            <div className="relative aspect-video bg-black">
              <img src={selectedCurso.image} alt={selectedCurso.title} className="w-full h-full object-cover opacity-50 grayscale" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />
            </div>
            <div className="p-8 md:p-12 -mt-20 relative z-10">
              <div className="inline-block px-4 py-2 bg-black text-white text-[10px] font-bold tracking-[0.2em] uppercase border border-white/10 mb-6">
                {selectedCurso.level}
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black tracking-tighter uppercase text-white mb-4">
                {selectedCurso.title}
              </h2>
              <p className="text-white/50 text-xs font-bold tracking-wider uppercase mb-8">
                Instrutor: {selectedCurso.instructor}
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8 py-6 border-y border-white/10">
                <div className="flex flex-col gap-1">
                  <span className="text-white/40 text-[10px] font-bold tracking-[0.2em] uppercase">Duração</span>
                  <span className="text-white font-medium">{selectedCurso.duration}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-white/40 text-[10px] font-bold tracking-[0.2em] uppercase">Módulos</span>
                  <span className="text-white font-medium">{selectedCurso.modules} Módulos</span>
                </div>
              </div>
              <div className="prose prose-invert max-w-none mb-12">
                <p className="text-white/70 leading-relaxed font-medium">
                  {selectedCurso.description}
                </p>
                <p className="text-white/70 leading-relaxed font-medium mt-4">
                  Este curso foi desenvolvido para aprofundar seu conhecimento e equipá-lo para a obra do ministério. Ao longo das semanas, você terá acesso a materiais exclusivos, aulas em vídeo e fóruns de discussão.
                </p>
              </div>
              <button className="w-full md:w-auto px-12 py-5 bg-white text-black text-xs font-bold tracking-[0.1em] uppercase hover:bg-white/90 transition-colors">
                Matricular-se Agora
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
