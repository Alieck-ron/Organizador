import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { PromptItem, ViewMode } from '../types';
import { SearchBar } from './SearchBar';
import { ViewToggle } from './ViewToggle';

interface PromptSectionProps {
  prompts: PromptItem[];
  onAdd: (prompt: PromptItem) => void;
  onUpdate: (id: string, updates: Partial<PromptItem>) => void;
  onDelete: (id: string) => void;
}

const CATEGORIES = [
  { value: 'imagen', label: 'Imágenes', icon: '🎨' },
  { value: 'texto', label: 'Texto', icon: '📝' },
  { value: 'audio', label: 'Audio', icon: '🎵' },
  { value: 'video', label: 'Video', icon: '🎬' },
  { value: 'codigo', label: 'Código', icon: '💻' },
  { value: 'otro', label: 'Otro', icon: '🔮' },
];

const AI_TOOLS = ['ChatGPT', 'Claude', 'Midjourney', 'DALL-E', 'Stable Diffusion', 'Gemini', 'Copilot', 'Otro'];

export const PromptSection = ({ prompts, onAdd, onUpdate, onDelete }: PromptSectionProps) => {
  const [view, setView] = useState<ViewMode>('cards');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  
  const [formData, setFormData] = useState({
    subject: '',
    category: 'texto' as PromptItem['category'],
    aiTool: 'ChatGPT',
    prompt: '',
    tags: '',
    notes: '',
    rating: 5,
  });

  const filteredPrompts = useMemo(() => {
    return prompts.filter((p) => {
      const matchesSearch = search === '' || 
        p.subject.toLowerCase().includes(search.toLowerCase()) ||
        p.prompt.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = categoryFilter === '' || p.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [prompts, search, categoryFilter]);

  const resetForm = () => {
    setFormData({
      subject: '',
      category: 'texto',
      aiTool: 'ChatGPT',
      prompt: '',
      tags: '',
      notes: '',
      rating: 5,
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString();
    
    if (editingId) {
      onUpdate(editingId, {
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      });
    } else {
      const newPrompt: PromptItem = {
        id: uuidv4(),
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        createdAt: now,
        updatedAt: now,
        isFavorite: false,
      };
      onAdd(newPrompt);
    }
    resetForm();
  };

  const startEdit = (prompt: PromptItem) => {
    setFormData({
      subject: prompt.subject,
      category: prompt.category,
      aiTool: prompt.aiTool,
      prompt: prompt.prompt,
      tags: prompt.tags.join(', '),
      notes: prompt.notes,
      rating: prompt.rating,
    });
    setEditingId(prompt.id);
    setShowForm(true);
  };

  return (
    <div className="flex-1 p-6 overflow-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-2xl">
            🤖
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Prompts de IA</h2>
            <p className="text-gray-400 text-sm">{prompts.length} prompts guardados</p>
          </div>
        </div>
      </motion.div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex-1 min-w-[200px]">
          <SearchBar value={search} onChange={setSearch} placeholder="Buscar por asunto, prompt o etiquetas..." />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-3 bg-[#12121a]/80 border border-blue-500/20 rounded-xl text-white focus:outline-none focus:border-blue-500/50"
        >
          <option value="">Todas las categorías</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>{cat.icon} {cat.label}</option>
          ))}
        </select>
        <ViewToggle view={view} onViewChange={setView} />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-medium flex items-center gap-2 hover:shadow-lg hover:shadow-blue-500/25 transition-all"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nuevo Prompt
        </motion.button>
      </div>

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && resetForm()}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-2xl bg-[#12121a] border border-blue-500/30 rounded-2xl p-6 max-h-[90vh] overflow-auto"
            >
              <h3 className="text-xl font-bold text-white mb-6">
                {editingId ? 'Editar Prompt' : 'Nuevo Prompt'}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Asunto *</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    placeholder="Ej: Generar descripción de producto"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Categoría *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as PromptItem['category'] })}
                      className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.value} value={cat.value}>{cat.icon} {cat.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Herramienta IA</label>
                    <select
                      value={formData.aiTool}
                      onChange={(e) => setFormData({ ...formData, aiTool: e.target.value })}
                      className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    >
                      {AI_TOOLS.map((tool) => (
                        <option key={tool} value={tool}>{tool}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Prompt *</label>
                  <textarea
                    required
                    value={formData.prompt}
                    onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 resize-none"
                    placeholder="Escribe el prompt aquí..."
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Etiquetas (separadas por coma)</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    placeholder="marketing, ecommerce, producto"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Notas adicionales</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 resize-none"
                    placeholder="Notas sobre resultados, variaciones, etc."
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Valoración: {formData.rating}/10</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) })}
                    className="w-full accent-blue-500"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 px-4 py-3 bg-gray-700 rounded-lg text-white hover:bg-gray-600 transition-all"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                  >
                    {editingId ? 'Guardar Cambios' : 'Crear Prompt'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      {filteredPrompts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="text-6xl mb-4">🤖</div>
          <h3 className="text-xl text-gray-400 mb-2">No hay prompts</h3>
          <p className="text-gray-500">Crea tu primer prompt para comenzar</p>
        </motion.div>
      ) : view === 'cards' ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filteredPrompts.map((prompt) => (
            <motion.div
              key={prompt.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5 }}
              className="card-3d bg-[#12121a]/80 border border-blue-500/20 rounded-xl p-5 hover:border-blue-500/40 transition-all perspective-1000"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="text-2xl">{CATEGORIES.find(c => c.value === prompt.category)?.icon}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => onUpdate(prompt.id, { isFavorite: !prompt.isFavorite })}
                    className={`text-lg ${prompt.isFavorite ? 'text-yellow-400' : 'text-gray-500 hover:text-yellow-400'}`}
                  >
                    {prompt.isFavorite ? '★' : '☆'}
                  </button>
                </div>
              </div>
              <h4 className="text-white font-semibold mb-2 line-clamp-1">{prompt.subject}</h4>
              <p className="text-gray-400 text-sm mb-3 line-clamp-3">{prompt.prompt}</p>
              <div className="flex flex-wrap gap-1 mb-3">
                {prompt.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                    {tag}
                  </span>
                ))}
                {prompt.tags.length > 3 && (
                  <span className="px-2 py-1 bg-gray-500/20 text-gray-400 text-xs rounded-full">
                    +{prompt.tags.length - 3}
                  </span>
                )}
              </div>
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>{prompt.aiTool}</span>
                <span>⭐ {prompt.rating}/10</span>
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-700">
                <button
                  onClick={() => startEdit(prompt)}
                  className="flex-1 px-3 py-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 text-sm"
                >
                  Editar
                </button>
                <button
                  onClick={() => navigator.clipboard.writeText(prompt.prompt)}
                  className="flex-1 px-3 py-2 bg-purple-600/20 text-purple-400 rounded-lg hover:bg-purple-600/30 text-sm"
                >
                  Copiar
                </button>
                <button
                  onClick={() => onDelete(prompt.id)}
                  className="px-3 py-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30 text-sm"
                >
                  🗑️
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="overflow-x-auto"
        >
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#12121a]/80 border-b border-blue-500/20">
                <th className="px-4 py-3 text-left text-gray-400 font-medium">Asunto</th>
                <th className="px-4 py-3 text-left text-gray-400 font-medium">Categoría</th>
                <th className="px-4 py-3 text-left text-gray-400 font-medium">Herramienta</th>
                <th className="px-4 py-3 text-left text-gray-400 font-medium">Etiquetas</th>
                <th className="px-4 py-3 text-left text-gray-400 font-medium">Rating</th>
                <th className="px-4 py-3 text-left text-gray-400 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredPrompts.map((prompt) => (
                <motion.tr
                  key={prompt.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-gray-800 hover:bg-blue-500/5"
                >
                  <td className="px-4 py-3 text-white">{prompt.subject}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                      {CATEGORIES.find(c => c.value === prompt.category)?.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400">{prompt.aiTool}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 flex-wrap">
                      {prompt.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-yellow-400">⭐ {prompt.rating}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => startEdit(prompt)} className="text-blue-400 hover:text-blue-300">✏️</button>
                      <button onClick={() => navigator.clipboard.writeText(prompt.prompt)} className="text-purple-400 hover:text-purple-300">📋</button>
                      <button onClick={() => onDelete(prompt.id)} className="text-red-400 hover:text-red-300">🗑️</button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}
    </div>
  );
};
