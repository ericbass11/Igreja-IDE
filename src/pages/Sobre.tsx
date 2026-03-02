import { motion } from 'motion/react';
import { MapPin, Clock, Users, Heart, Target } from 'lucide-react';

export function Sobre() {
  return (
    <div className="flex flex-col bg-black">
      {/* Hero */}
      <section className="relative pt-48 pb-24 overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <span className="text-white/50 font-bold tracking-[0.2em] uppercase text-xs mb-8 block">Nossa História</span>
            <h1 className="text-6xl md:text-8xl font-display font-black leading-[0.85] tracking-tighter uppercase mb-8">
              Quem <br /> Somos
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-medium max-w-2xl">
              A Igreja Família IDE nasceu com o propósito de amar a Deus sobre todas as coisas e ao próximo como a nós mesmos. Somos uma comunidade acolhedora, focada no ensino da Palavra e na transformação de vidas.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Missão, Visão, Valores */}
      <section className="border-b border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {[
            { title: 'Missão', icon: Target, desc: 'Ir por todo o mundo e pregar o evangelho a toda criatura, fazendo discípulos de todas as nações.' },
            { title: 'Visão', icon: Users, desc: 'Ser uma igreja relevante na sociedade, que transforma famílias e forma líderes para o Reino de Deus.' },
            { title: 'Valores', icon: Heart, desc: 'Amor, Integridade, Excelência, Serviço, Comunhão e Ensino Bíblico.' },
          ].map((item, i) => (
            <div key={i} className="p-12 md:p-16 border-b md:border-b-0 md:border-r border-white/10 last:border-r-0 hover:bg-white/5 transition-colors">
              <item.icon className="w-8 h-8 text-white mb-8" />
              <h3 className="text-3xl font-display font-black uppercase tracking-tighter text-white mb-4">{item.title}</h3>
              <p className="text-white/60 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Liderança */}
      <section className="py-24 border-b border-white/10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col mb-16">
            <span className="text-white/50 font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Pastores</span>
            <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter uppercase">Nossa Liderança</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group flex flex-col gap-6">
                <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900">
                  <img 
                    src={`https://picsum.photos/seed/pastor${i}/600/800`} 
                    alt="Pastor" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-black uppercase tracking-tighter text-white">Pr. Nome Sobrenome</h3>
                  <p className="text-white/50 text-xs font-bold tracking-wider uppercase mt-1">Pastor Sênior</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Onde Estamos */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-12">
              <div>
                <span className="text-white/50 font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Localização</span>
                <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter uppercase">Onde Estamos</h2>
              </div>
              
              <div className="flex flex-col gap-8">
                <div className="flex items-start gap-6">
                  <MapPin className="w-8 h-8 text-white shrink-0" />
                  <div>
                    <h4 className="text-2xl font-display font-black uppercase tracking-tighter text-white mb-2">Endereço</h4>
                    <p className="text-white/60 font-medium">Av. Principal, 1000 - Centro<br />Cidade - Estado, 00000-000</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <Clock className="w-8 h-8 text-white shrink-0" />
                  <div>
                    <h4 className="text-2xl font-display font-black uppercase tracking-tighter text-white mb-2">Horários de Culto</h4>
                    <ul className="text-white/60 font-medium space-y-2">
                      <li>Domingo: 10h e 18h</li>
                      <li>Quarta-feira: 20h</li>
                      <li>Sábado (Jovens): 19h30</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full aspect-square md:aspect-video lg:aspect-square bg-zinc-900 border border-white/10 relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
                alt="Map" 
                className="w-full h-full object-cover opacity-50 grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white text-black px-6 py-3 font-bold tracking-wider uppercase text-sm flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Abrir no Maps
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
