import { motion } from 'motion/react';
import { Heart, CreditCard, Landmark, QrCode, Copy, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export function Contribuir() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('00.000.000/0001-00');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-16 pb-24">
      {/* Hero */}
      <section className="pt-32 pb-12 bg-ide-surface border-b border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl flex flex-col gap-6 text-center mx-auto items-center">
            <div className="w-16 h-16 rounded-full bg-ide-pink/10 flex items-center justify-center text-ide-pink mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h1 className="text-5xl md:text-6xl font-display font-bold leading-tight">
              Semeie na <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ide-purple to-ide-pink">
                Obra de Deus
              </span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed max-w-2xl">
              "Cada um dê conforme determinou em seu coração, não com pesar ou por obrigação, pois Deus ama quem dá com alegria." - 2 Coríntios 9:7
            </p>
          </div>
        </div>
      </section>

      {/* Formas de Contribuição */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Pix */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-ide-purple/20 to-ide-pink/20 rounded-[2.5rem] p-8 md:p-12 border border-white/10 flex flex-col items-center text-center gap-8 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-ide-bg/40 backdrop-blur-sm z-0" />
            
            <div className="relative z-10 flex flex-col items-center w-full">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-6 backdrop-blur-md border border-white/20">
                <QrCode className="w-8 h-8" />
              </div>
              
              <h2 className="text-3xl font-display font-bold text-white mb-2">Pix</h2>
              <p className="text-white/70 text-sm mb-8">A forma mais rápida e prática de contribuir.</p>
              
              <div className="bg-white p-4 rounded-2xl mb-8">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=00.000.000/0001-00`} 
                  alt="QR Code Pix" 
                  className="w-48 h-48"
                />
              </div>
              
              <div className="w-full bg-black/40 rounded-2xl p-4 border border-white/10 flex items-center justify-between gap-4 backdrop-blur-md">
                <div className="flex flex-col items-start">
                  <span className="text-xs text-white/50 font-medium uppercase tracking-wider">Chave CNPJ</span>
                  <span className="text-lg font-mono text-white">00.000.000/0001-00</span>
                </div>
                <button 
                  onClick={handleCopy}
                  className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors shrink-0"
                >
                  {copied ? <CheckCircle2 className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Outras Formas */}
          <div className="flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-ide-surface rounded-3xl p-8 border border-white/5 hover:border-white/20 transition-colors flex flex-col gap-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-ide-blue/10 flex items-center justify-center text-ide-blue">
                  <Landmark className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-semibold text-white">Transferência</h3>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <h4 className="text-sm font-semibold text-ide-blue mb-2">Banco Itaú (341)</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-white/50 block text-xs mb-1">Agência</span>
                      <span className="text-white font-mono">0000</span>
                    </div>
                    <div>
                      <span className="text-white/50 block text-xs mb-1">Conta Corrente</span>
                      <span className="text-white font-mono">00000-0</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <h4 className="text-sm font-semibold text-ide-purple mb-2">Banco Bradesco (237)</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-white/50 block text-xs mb-1">Agência</span>
                      <span className="text-white font-mono">0000</span>
                    </div>
                    <div>
                      <span className="text-white/50 block text-xs mb-1">Conta Corrente</span>
                      <span className="text-white font-mono">00000-0</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-xs text-white/40 mt-2">
                  Favorecido: Igreja Família IDE<br />
                  CNPJ: 00.000.000/0001-00
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-ide-surface rounded-3xl p-8 border border-white/5 hover:border-white/20 transition-colors flex flex-col gap-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-ide-pink/10 flex items-center justify-center text-ide-pink">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-semibold text-white">Cartão de Crédito</h3>
              </div>
              
              <p className="text-white/60 text-sm leading-relaxed">
                Você também pode contribuir de forma recorrente ou pontual através do nosso gateway de pagamento seguro.
              </p>
              
              <button className="w-full py-4 rounded-xl bg-white text-ide-bg font-semibold hover:bg-white/90 transition-colors mt-2">
                Contribuir com Cartão
              </button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
