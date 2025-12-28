import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PromptItem, ProgrammingItem, CustomSection } from './types';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Sidebar } from './components/Sidebar';
import { PromptSection } from './components/PromptSection';
import { ProgrammingSection } from './components/ProgrammingSection';
import { CustomSectionView } from './components/CustomSectionView';
import { CreateSectionModal } from './components/CreateSectionModal';
import {
  getPrompts,
  savePrompts,
  getProgramming,
  saveProgramming,
  getCustomSections,
  saveCustomSections,
} from './utils/storage';

export function App() {
  const [activeSection, setActiveSection] = useState('prompts');
  const [prompts, setPrompts] = useState<PromptItem[]>([]);
  const [programming, setProgramming] = useState<ProgrammingItem[]>([]);
  const [customSections, setCustomSections] = useState<CustomSection[]>([]);
  const [showCreateSection, setShowCreateSection] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const storedPrompts = getPrompts();
    const storedProgramming = getProgramming();
    const storedSections = getCustomSections();
    
    // Add sample data if empty
    if (storedPrompts.length === 0) {
      const samplePrompts: PromptItem[] = [
        {
          id: '1',
          subject: 'Generar descripción de producto SEO',
          category: 'texto',
          aiTool: 'ChatGPT',
          prompt: 'Actúa como un experto en copywriting y SEO. Genera una descripción de producto optimizada para motores de búsqueda para [PRODUCTO]. Incluye palabras clave relevantes, beneficios principales y un llamado a la acción convincente. Máximo 150 palabras.',
          tags: ['SEO', 'ecommerce', 'copywriting', 'producto'],
          notes: 'Funciona muy bien para tiendas online',
          rating: 9,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isFavorite: true,
        },
        {
          id: '2',
          subject: 'Crear imagen estilo cyberpunk',
          category: 'imagen',
          aiTool: 'Midjourney',
          prompt: 'Futuristic cyberpunk city at night, neon lights reflecting on wet streets, flying cars, holographic advertisements, cinematic lighting, detailed architecture, 8k, photorealistic --ar 16:9 --v 6',
          tags: ['cyberpunk', 'ciudad', 'neon', 'futurista'],
          notes: 'Usar --ar 16:9 para formato panorámico',
          rating: 10,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isFavorite: true,
        },
        {
          id: '3',
          subject: 'Refactorizar código a TypeScript',
          category: 'codigo',
          aiTool: 'Claude',
          prompt: 'Analiza el siguiente código JavaScript y conviértelo a TypeScript con tipado estricto. Añade interfaces para todos los objetos, usa tipos genéricos donde sea apropiado y añade comentarios JSDoc para las funciones principales.\n\n[CÓDIGO]',
          tags: ['typescript', 'refactoring', 'code'],
          notes: 'Ideal para migrar proyectos legacy',
          rating: 8,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isFavorite: false,
        },
      ];
      setPrompts(samplePrompts);
      savePrompts(samplePrompts);
    } else {
      setPrompts(storedPrompts);
    }
    
    if (storedProgramming.length === 0) {
      const sampleProgramming: ProgrammingItem[] = [
        {
          id: '1',
          title: 'Hook personalizado para fetch con cache',
          language: 'TypeScript',
          framework: 'React',
          category: 'snippet',
          code: `import { useState, useEffect } from 'react';

const cache = new Map();

export function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (cache.has(url)) {
      setData(cache.get(url));
      setLoading(false);
      return;
    }

    fetch(url)
      .then(res => res.json())
      .then(data => {
        cache.set(url, data);
        setData(data);
      })
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}`,
          description: 'Hook reutilizable para hacer peticiones HTTP con sistema de cache en memoria',
          tags: ['react', 'hooks', 'fetch', 'cache', 'custom-hook'],
          sourceUrl: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isFavorite: true,
        },
        {
          id: '2',
          title: 'Debounce function utility',
          language: 'TypeScript',
          framework: 'Ninguno',
          category: 'snippet',
          code: `export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;

  return function (...args: Parameters<T>) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), wait);
  };
}

// Uso:
// const debouncedSearch = debounce((query) => search(query), 300);`,
          description: 'Función de utilidad para implementar debounce en eventos frecuentes como búsquedas o scroll',
          tags: ['utility', 'debounce', 'performance', 'typescript'],
          sourceUrl: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isFavorite: false,
        },
        {
          id: '3',
          title: 'Solución: Error de hidratación en Next.js',
          language: 'TypeScript',
          framework: 'Next.js',
          category: 'error',
          code: `// Error: "Hydration failed because the initial UI does not match"
// Solución: Usar useEffect para código que depende del cliente

import { useState, useEffect } from 'react';

function ClientOnlyComponent() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return <div>{/* Contenido que usa APIs del navegador */}</div>;
}`,
          description: 'Cómo solucionar el error de hidratación cuando usas APIs del navegador en Next.js',
          tags: ['nextjs', 'hydration', 'error', 'ssr'],
          sourceUrl: 'https://nextjs.org/docs/messages/react-hydration-error',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isFavorite: true,
        },
      ];
      setProgramming(sampleProgramming);
      saveProgramming(sampleProgramming);
    } else {
      setProgramming(storedProgramming);
    }
    
    setCustomSections(storedSections);
  }, []);

  // Prompt handlers
  const handleAddPrompt = (prompt: PromptItem) => {
    const updated = [prompt, ...prompts];
    setPrompts(updated);
    savePrompts(updated);
  };

  const handleUpdatePrompt = (id: string, updates: Partial<PromptItem>) => {
    const updated = prompts.map(p => 
      p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
    );
    setPrompts(updated);
    savePrompts(updated);
  };

  const handleDeletePrompt = (id: string) => {
    const updated = prompts.filter(p => p.id !== id);
    setPrompts(updated);
    savePrompts(updated);
  };

  // Programming handlers
  const handleAddProgramming = (item: ProgrammingItem) => {
    const updated = [item, ...programming];
    setProgramming(updated);
    saveProgramming(updated);
  };

  const handleUpdateProgramming = (id: string, updates: Partial<ProgrammingItem>) => {
    const updated = programming.map(p => 
      p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
    );
    setProgramming(updated);
    saveProgramming(updated);
  };

  const handleDeleteProgramming = (id: string) => {
    const updated = programming.filter(p => p.id !== id);
    setProgramming(updated);
    saveProgramming(updated);
  };

  // Custom section handlers
  const handleCreateCustomSection = (section: CustomSection) => {
    const updated = [...customSections, section];
    setCustomSections(updated);
    saveCustomSections(updated);
    setActiveSection(`custom-${section.id}`);
  };

  const handleUpdateCustomSection = (id: string, updates: Partial<CustomSection>) => {
    const updated = customSections.map(s => 
      s.id === id ? { ...s, ...updates } : s
    );
    setCustomSections(updated);
    saveCustomSections(updated);
  };

  const handleDeleteCustomSection = (id: string) => {
    const updated = customSections.filter(s => s.id !== id);
    setCustomSections(updated);
    saveCustomSections(updated);
    setActiveSection('prompts');
  };

  const getCurrentCustomSection = () => {
    if (activeSection.startsWith('custom-')) {
      const id = activeSection.replace('custom-', '');
      return customSections.find(s => s.id === id);
    }
    return null;
  };

  const currentCustomSection = getCurrentCustomSection();

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden">
      <AnimatedBackground />
      
      <div className="relative z-10 flex min-h-screen">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          customSections={customSections}
          onCreateSection={() => setShowCreateSection(true)}
        />
        
        <main className="flex-1 overflow-hidden">
          {/* Header decoration */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
          >
            <svg viewBox="0 0 400 400" className="w-full h-full opacity-20">
              <defs>
                <linearGradient id="headerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
              </defs>
              <motion.circle
                cx="300"
                cy="100"
                r="80"
                fill="none"
                stroke="url(#headerGrad)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1, rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              <motion.circle
                cx="300"
                cy="100"
                r="60"
                fill="none"
                stroke="url(#headerGrad)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1, rotate: -360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              <motion.circle
                cx="300"
                cy="100"
                r="40"
                fill="none"
                stroke="url(#headerGrad)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1, rotate: 360 }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              />
            </svg>
          </motion.div>

          {/* Content */}
          {activeSection === 'prompts' && (
            <PromptSection
              prompts={prompts}
              onAdd={handleAddPrompt}
              onUpdate={handleUpdatePrompt}
              onDelete={handleDeletePrompt}
            />
          )}
          
          {activeSection === 'programming' && (
            <ProgrammingSection
              items={programming}
              onAdd={handleAddProgramming}
              onUpdate={handleUpdateProgramming}
              onDelete={handleDeleteProgramming}
            />
          )}
          
          {currentCustomSection && (
            <CustomSectionView
              section={currentCustomSection}
              onUpdateSection={(updates) => handleUpdateCustomSection(currentCustomSection.id, updates)}
              onDeleteSection={() => handleDeleteCustomSection(currentCustomSection.id)}
            />
          )}
        </main>
      </div>

      {/* Create Section Modal */}
      <CreateSectionModal
        isOpen={showCreateSection}
        onClose={() => setShowCreateSection(false)}
        onCreate={handleCreateCustomSection}
      />

      {/* Stats Bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-64 right-0 bg-[#12121a]/90 backdrop-blur-xl border-t border-blue-500/20 px-6 py-3"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-gray-400 text-sm">
                <span className="text-white font-medium">{prompts.length}</span> Prompts
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-gray-400 text-sm">
                <span className="text-white font-medium">{programming.length}</span> Recursos de código
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
              <span className="text-gray-400 text-sm">
                <span className="text-white font-medium">{customSections.length}</span> Secciones personalizadas
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-xs">
              Datos guardados localmente
            </span>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
              <span className="text-green-400 text-xs">Sincronizado</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
