import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, Clock } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function Home() {
  return (
    <div className="flex flex-col bg-black">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Video/Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2073&auto=format&fit=crop" 
            alt="Worship" 
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-5xl mx-auto flex flex-col items-center gap-6"
          >
            <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-display font-black leading-[0.85] tracking-tighter text-white uppercase">
              Bem-vindo <br /> à Família
            </h1>

            <p className="text-lg md:text-2xl text-white/80 max-w-2xl font-medium mt-4">
              Uma igreja apaixonada por Jesus e pelas pessoas.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6 mt-8">
              <Link 
                to="/sobre"
                className="px-8 py-4 bg-white text-black font-bold tracking-[0.1em] text-sm hover:bg-white/90 transition-colors w-full sm:w-auto text-center"
              >
                PLANEJE SUA VISITA
              </Link>
              <Link 
                to="/ao-vivo"
                className="px-8 py-4 border border-white text-white font-bold tracking-[0.1em] text-sm hover:bg-white hover:text-black transition-colors w-full sm:w-auto text-center"
              >
                ASSISTIR AO VIVO
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Times & Location - Split Layout */}
      <section className="border-t border-b border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-12 md:p-24 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10">
            <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase mb-8">
              Junte-se a nós <br /> neste domingo
            </h2>
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-white/50 shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-1">Horários</h3>
                  <p className="text-white/60">Domingo às 10h e 18h</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-white/50 shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-1">Localização</h3>
                  <p className="text-white/60">Av. Principal, 1000 - Centro<br />Sua Cidade, Estado</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-[400px] md:h-auto">
            <img 
              src="https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop" 
              alt="Church Building" 
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Latest Message - Editorial Style */}
      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter uppercase">
            Última <br /> Mensagem
          </h2>
          <Link to="/conteudo" className="text-sm font-bold tracking-[0.1em] uppercase hover:text-white/70 transition-colors flex items-center gap-2 pb-2 border-b border-white">
            Ver todas as mensagens
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="group relative block overflow-hidden">
          <div className="aspect-video md:aspect-[21/9] w-full overflow-hidden bg-zinc-900">
            <img 
              src="https://picsum.photos/seed/sermon1/1920/1080" 
              alt="Latest Sermon" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-8 md:p-16">
            <div className="flex items-center gap-4 text-sm font-bold tracking-[0.1em] uppercase mb-4">
              <span className="text-white">Série: O Poder da Graça</span>
              <span className="w-1 h-1 bg-white rounded-full" />
              <span className="text-white/60">12 Mar 2024</span>
            </div>
            <h3 className="text-4xl md:text-6xl font-display font-black tracking-tighter text-white uppercase max-w-4xl">
              A Graça que Transforma
            </h3>
          </div>
        </div>
      </section>

      {/* Next Steps Grid */}
      <section className="border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {[
            { title: 'Cursos', desc: 'Aprofunde seu conhecimento na Palavra.', to: '/cursos', img: 'https://picsum.photos/seed/cursos/800/800' },
            { title: 'Grupos', desc: 'Encontre comunidade e faça amigos.', to: '/participe', img: 'https://picsum.photos/seed/grupos/800/800' },
            { title: 'Servir', desc: 'Use seus dons para abençoar outros.', to: '/participe', img: 'https://picsum.photos/seed/servir/800/800' },
          ].map((item, i) => (
            <Link 
              key={i} 
              to={item.to}
              className="group relative aspect-square overflow-hidden border-b md:border-b-0 md:border-r border-white/10 last:border-r-0"
            >
              <img 
                src={item.img} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
              <div className="absolute inset-0 p-12 flex flex-col justify-end">
                <h3 className="text-4xl font-display font-black tracking-tighter uppercase mb-2">{item.title}</h3>
                <p className="text-white/70 font-medium">{item.desc}</p>
                <div className="mt-6 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
