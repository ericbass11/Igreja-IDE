import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, MapPin, Mail, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-24 pb-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand */}
          <div className="flex flex-col gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <span className="font-display font-black text-3xl tracking-tighter text-white">
                FAMÍLIA IDE
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed font-medium">
              Uma igreja apaixonada por Jesus e pelas pessoas. Nossa missão é levar o amor de Deus a todos os lugares.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Youtube className="w-6 h-6" />
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="font-bold text-xs tracking-[0.2em] uppercase text-white/40 mb-8">Links Rápidos</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="/sobre" className="text-white/80 hover:text-white text-sm font-bold tracking-wider uppercase transition-colors">Quem Somos</Link></li>
              <li><Link to="/conteudo" className="text-white/80 hover:text-white text-sm font-bold tracking-wider uppercase transition-colors">Mensagens</Link></li>
              <li><Link to="/cursos" className="text-white/80 hover:text-white text-sm font-bold tracking-wider uppercase transition-colors">Cursos</Link></li>
              <li><Link to="/ao-vivo" className="text-white/80 hover:text-white text-sm font-bold tracking-wider uppercase transition-colors">Ao Vivo</Link></li>
              <li><Link to="/participe" className="text-white/80 hover:text-white text-sm font-bold tracking-wider uppercase transition-colors">Participe</Link></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-bold text-xs tracking-[0.2em] uppercase text-white/40 mb-8">Contato</h4>
            <ul className="flex flex-col gap-6">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-white/40 shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm font-medium">Av. Principal, 1000 - Centro<br />Cidade - Estado, 00000-000</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-white/40 shrink-0" />
                <span className="text-white/80 text-sm font-medium">(00) 00000-0000</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-white/40 shrink-0" />
                <span className="text-white/80 text-sm font-medium">contato@familiaide.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-xs tracking-[0.2em] uppercase text-white/40 mb-8">Newsletter</h4>
            <p className="text-white/60 text-sm mb-6 font-medium">Receba nossas atualizações e palavras semanais.</p>
            <form className="flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="SEU MELHOR E-MAIL" 
                className="bg-transparent border-b border-white/20 px-0 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
              />
              <button className="bg-white text-black px-6 py-3 text-xs font-bold tracking-[0.1em] uppercase hover:bg-white/90 transition-colors self-start">
                Inscrever-se
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs font-medium text-center md:text-left">
            &copy; {new Date().getFullYear()} IGREJA FAMÍLIA IDE. TODOS OS DIREITOS RESERVADOS.
          </p>
          <div className="flex items-center gap-6 text-xs font-bold tracking-wider uppercase text-white/40">
            <Link to="/admin" className="hover:text-white transition-colors">Admin</Link>
            <Link to="/privacidade" className="hover:text-white transition-colors">Privacidade</Link>
            <Link to="/termos" className="hover:text-white transition-colors">Termos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
