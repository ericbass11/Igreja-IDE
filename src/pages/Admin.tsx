import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Video, 
  FileText, 
  Radio, 
  Settings, 
  Plus, 
  Edit2, 
  Trash2, 
  Image as ImageIcon,
  Search,
  LogOut,
  BookOpen,
  MoreVertical
} from 'lucide-react';
import { Link } from 'react-router-dom';

type Tab = 'dashboard' | 'cursos' | 'mensagens' | 'noticias' | 'aovivo';

export function Admin() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isAdding, setIsAdding] = useState(false);

  // Mock data for the dashboard
  const stats = [
    { label: 'Total de Visualizações', value: '124.5K', change: '+12%' },
    { label: 'Novos Alunos', value: '842', change: '+5%' },
    { label: 'Mensagens Lidas', value: '12.4K', change: '+18%' },
    { label: 'Espectadores Ao Vivo (Pico)', value: '3.2K', change: '-2%' },
  ];

  // Mock data for content
  const mockContent = [
    { id: '1', title: 'Fundamentos da Fé', type: 'Curso', status: 'Publicado', date: '02/03/2026' },
    { id: '2', title: 'O Poder da Graça', type: 'Mensagem', status: 'Publicado', date: '28/02/2026' },
    { id: '3', title: 'Conferência de Jovens 2026', type: 'Notícia', status: 'Rascunho', date: '25/02/2026' },
    { id: '4', title: 'Liderança Servidora', type: 'Curso', status: 'Publicado', date: '20/02/2026' },
    { id: '5', title: 'Culto de Celebração', type: 'Ao Vivo', status: 'Agendado', date: '08/03/2026' },
  ];

  const renderDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="p-6 border border-white/10 bg-zinc-900/50 flex flex-col gap-2">
            <span className="text-[10px] font-bold tracking-widest uppercase text-white/50">{stat.label}</span>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-mono text-white">{stat.value}</span>
              <span className={`text-xs font-mono ${stat.change.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-bold tracking-widest uppercase text-white">Conteúdo Recente</h2>
          <button className="text-xs font-bold tracking-widest uppercase text-white/50 hover:text-white transition-colors">
            Ver Todos
          </button>
        </div>
        
        <div className="border border-white/10 bg-black">
          {/* Table Header */}
          <div className="grid grid-cols-12 p-4 border-b border-white/10 bg-zinc-900/50">
            <div className="col-span-1 text-[10px] font-bold tracking-widest uppercase text-white/40">ID</div>
            <div className="col-span-5 text-[10px] font-bold tracking-widest uppercase text-white/40">Título</div>
            <div className="col-span-2 text-[10px] font-bold tracking-widest uppercase text-white/40">Tipo</div>
            <div className="col-span-2 text-[10px] font-bold tracking-widest uppercase text-white/40">Status</div>
            <div className="col-span-2 text-[10px] font-bold tracking-widest uppercase text-white/40 text-right">Data</div>
          </div>
          
          {/* Table Body */}
          <div className="flex flex-col">
            {mockContent.map((item, i) => (
              <div 
                key={i} 
                className="grid grid-cols-12 p-4 border-b border-white/5 hover:bg-white hover:text-black transition-colors group cursor-pointer items-center"
              >
                <div className="col-span-1 text-xs font-mono text-white/40 group-hover:text-black/40">{item.id.padStart(3, '0')}</div>
                <div className="col-span-5 text-sm font-medium">{item.title}</div>
                <div className="col-span-2 text-xs font-mono">{item.type}</div>
                <div className="col-span-2">
                  <span className={`px-2 py-1 text-[10px] font-bold tracking-wider uppercase border ${
                    item.status === 'Publicado' ? 'border-emerald-500/30 text-emerald-500 group-hover:border-emerald-600 group-hover:text-emerald-700' : 
                    item.status === 'Rascunho' ? 'border-amber-500/30 text-amber-500 group-hover:border-amber-600 group-hover:text-amber-700' : 
                    'border-blue-500/30 text-blue-500 group-hover:border-blue-600 group-hover:text-blue-700'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <div className="col-span-2 text-xs font-mono text-right text-white/60 group-hover:text-black/60">{item.date}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderContentManager = (title: string, type: string) => (
    <div className="space-y-6 flex flex-col h-full">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-display font-black tracking-tighter uppercase text-white">Gerenciar {title}</h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 px-4 py-2 bg-white text-black text-xs font-bold tracking-widest uppercase hover:bg-white/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Novo {type}
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input 
            type="text" 
            placeholder="Buscar conteúdo..." 
            className="w-full bg-zinc-900/50 border border-white/10 pl-12 pr-4 py-3 text-sm font-medium text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
          />
        </div>
        <select className="bg-zinc-900/50 border border-white/10 px-4 py-3 text-sm font-medium text-white focus:outline-none focus:border-white transition-colors appearance-none min-w-[150px]">
          <option>Todos os Status</option>
          <option>Publicado</option>
          <option>Rascunho</option>
        </select>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="group border border-white/10 bg-zinc-900/30 hover:border-white/30 transition-colors flex flex-col">
            <div className="aspect-video bg-zinc-800 relative overflow-hidden">
              <img 
                src={`https://picsum.photos/seed/${title}${i}/800/600`} 
                alt="Thumbnail" 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
              />
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="w-8 h-8 bg-black/80 backdrop-blur flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 bg-black/80 backdrop-blur flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-5 flex flex-col gap-3 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-widest uppercase text-white/40">ID: {i.toString().padStart(3, '0')}</span>
                <span className="px-2 py-1 text-[9px] font-bold tracking-wider uppercase border border-emerald-500/30 text-emerald-500">Publicado</span>
              </div>
              <h3 className="text-lg font-bold text-white leading-tight">Título do {type} de Exemplo {i}</h3>
              <p className="text-xs text-white/50 line-clamp-2 mt-auto">Breve descrição do conteúdo para dar contexto ao administrador sobre o que se trata este item específico.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Form Modal/Overlay
  const renderForm = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-sm">
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-2xl h-full bg-zinc-950 border-l border-white/10 flex flex-col"
      >
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black">
          <h2 className="text-xl font-display font-black tracking-tighter uppercase text-white">Adicionar Novo Conteúdo</h2>
          <button 
            onClick={() => setIsAdding(false)}
            className="text-white/50 hover:text-white transition-colors"
          >
            <XIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-8 custom-scrollbar">
          {/* Form Fields */}
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold tracking-widest uppercase text-white/60">Título</label>
              <input 
                type="text" 
                placeholder="Ex: O Poder da Graça" 
                className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-lg font-medium text-white placeholder:text-white/20 focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold tracking-widest uppercase text-white/60">Tipo de Conteúdo</label>
              <select className="w-full bg-zinc-900 border border-white/10 px-4 py-3 text-sm font-medium text-white focus:outline-none focus:border-white transition-colors appearance-none">
                <option>Curso</option>
                <option>Mensagem (Vídeo/Áudio)</option>
                <option>Notícia/Artigo</option>
                <option>Transmissão Ao Vivo</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold tracking-widest uppercase text-white/60">Descrição / Texto</label>
              <textarea 
                rows={6}
                placeholder="Escreva o conteúdo aqui..." 
                className="w-full bg-zinc-900/50 border border-white/10 p-4 text-sm font-medium text-white placeholder:text-white/20 focus:outline-none focus:border-white transition-colors resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest uppercase text-white/60">Imagem de Capa (URL)</label>
                <div className="relative">
                  <ImageIcon className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input 
                    type="text" 
                    placeholder="https://..." 
                    className="w-full bg-transparent border-b border-white/20 pl-8 pr-0 py-3 text-sm font-medium text-white placeholder:text-white/20 focus:outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest uppercase text-white/60">Vídeo (URL YouTube)</label>
                <div className="relative">
                  <Video className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input 
                    type="text" 
                    placeholder="https://youtube.com/..." 
                    className="w-full bg-transparent border-b border-white/20 pl-8 pr-0 py-3 text-sm font-medium text-white placeholder:text-white/20 focus:outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-white/10 bg-black flex justify-end gap-4">
          <button 
            onClick={() => setIsAdding(false)}
            className="px-6 py-3 border border-white/20 text-white text-xs font-bold tracking-widest uppercase hover:bg-white/5 transition-colors"
          >
            Cancelar
          </button>
          <button 
            onClick={() => setIsAdding(false)}
            className="px-6 py-3 bg-white text-black text-xs font-bold tracking-widest uppercase hover:bg-white/90 transition-colors"
          >
            Salvar e Publicar
          </button>
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-zinc-950 flex flex-col shrink-0">
        <div className="p-6 border-b border-white/10">
          <Link to="/" className="text-xl font-display font-black tracking-tighter uppercase flex items-center gap-2">
            <span className="w-6 h-6 bg-white text-black flex items-center justify-center text-sm">I</span>
            Igreja<span className="text-white/50">Admin</span>
          </Link>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-3 px-4 py-3 text-xs font-bold tracking-widest uppercase transition-colors ${activeTab === 'dashboard' ? 'bg-white text-black' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('cursos')}
            className={`flex items-center gap-3 px-4 py-3 text-xs font-bold tracking-widest uppercase transition-colors ${activeTab === 'cursos' ? 'bg-white text-black' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
          >
            <BookOpen className="w-4 h-4" />
            Cursos
          </button>
          <button 
            onClick={() => setActiveTab('mensagens')}
            className={`flex items-center gap-3 px-4 py-3 text-xs font-bold tracking-widest uppercase transition-colors ${activeTab === 'mensagens' ? 'bg-white text-black' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
          >
            <Video className="w-4 h-4" />
            Mensagens
          </button>
          <button 
            onClick={() => setActiveTab('noticias')}
            className={`flex items-center gap-3 px-4 py-3 text-xs font-bold tracking-widest uppercase transition-colors ${activeTab === 'noticias' ? 'bg-white text-black' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
          >
            <FileText className="w-4 h-4" />
            Notícias
          </button>
          <button 
            onClick={() => setActiveTab('aovivo')}
            className={`flex items-center gap-3 px-4 py-3 text-xs font-bold tracking-widest uppercase transition-colors ${activeTab === 'aovivo' ? 'bg-white text-black' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
          >
            <Radio className="w-4 h-4" />
            Ao Vivo
          </button>
        </nav>

        <div className="p-4 border-t border-white/10">
          <button className="flex items-center gap-3 px-4 py-3 text-xs font-bold tracking-widest uppercase text-white/60 hover:text-white hover:bg-white/5 transition-colors w-full">
            <Settings className="w-4 h-4" />
            Configurações
          </button>
          <Link to="/" className="flex items-center gap-3 px-4 py-3 text-xs font-bold tracking-widest uppercase text-red-500 hover:bg-red-500/10 transition-colors w-full mt-2">
            <LogOut className="w-4 h-4" />
            Sair do Admin
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden bg-black relative">
        {/* Topbar */}
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-8 shrink-0 bg-zinc-950/50 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">AD</div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white">Administrador</span>
              <span className="text-[10px] text-white/50 font-mono">admin@igreja.com</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono text-white/40 border border-white/10 px-3 py-1 bg-black">
              STATUS: ONLINE
            </span>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && renderDashboard()}
            {activeTab === 'cursos' && renderContentManager('Cursos', 'Curso')}
            {activeTab === 'mensagens' && renderContentManager('Mensagens', 'Mensagem')}
            {activeTab === 'noticias' && renderContentManager('Notícias', 'Notícia')}
            {activeTab === 'aovivo' && renderContentManager('Transmissões', 'Transmissão')}
          </div>
        </div>
      </main>

      {/* Form Overlay */}
      {isAdding && renderForm()}
    </div>
  );
}

// Helper icon component since X is not imported from lucide-react above
function XIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
