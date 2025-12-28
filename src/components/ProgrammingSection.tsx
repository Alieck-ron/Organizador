import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { ProgrammingItem, ViewMode } from '../types';
import { SearchBar } from './SearchBar';
import { ViewToggle } from './ViewToggle';

interface ProgrammingSectionProps {
  items: ProgrammingItem[];
  onAdd: (item: ProgrammingItem) => void;
  onUpdate: (id: string, updates: Partial<ProgrammingItem>) => void;
  onDelete: (id: string) => void;
}

const CATEGORIES = [
  { value: 'snippet', label: 'Snippet', icon: '✂️' },
  { value: 'tutorial', label: 'Tutorial', icon: '📚' },
  { value: 'documentacion', label: 'Documentación', icon: '📄' },
  { value: 'proyecto', label: 'Proyecto', icon: '🚀' },
  { value: 'error', label: 'Solución Error', icon: '🐛' },
  { value: 'tip', label: 'Tip/Truco', icon: '💡' },
];

const LANGUAGES = ['JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'C++', 'Go', 'Rust', 'PHP', 'Ruby', 'Swift', 'Kotlin', 'SQL', 'HTML/CSS', 'Otro'];
const FRAMEWORKS = ['React', 'Vue', 'Angular', 'Next.js', 'Node.js', 'Express', 'Django', 'Flask', 'Spring', '.NET', 'Laravel', 'Rails', 'Ninguno', 'Otro'];

export const ProgrammingSection = ({ items, onAdd, onUpdate, onDelete }: ProgrammingSectionProps) => {
  const [view, setView] = useState<ViewMode>('cards');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [languageFilter, setLanguageFilter] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    language: 'JavaScript',
    framework: 'Ninguno',
    category: 'snippet' as ProgrammingItem['category'],
    code: '',
    description: '',
    tags: '',
    sourceUrl: '',
  });

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch = search === '' || 
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase()) ||
        item.code.toLowerCase().includes(search.toLowerCase()) ||
        item.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
      const matchesLanguage = languageFilter === '' || item.language === languageFilter;
      return matchesSearch && matchesLanguage;
    });
  }, [items, search, languageFilter]);

  const resetForm = () => {
    setFormData({
      title: '',
      language: 'JavaScript',
      framework: 'Ninguno',
      category: 'snippet',
      code: '',
      description: '',
      tags: '',
      sourceUrl: '',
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
      const newItem: ProgrammingItem = {
        id: uuidv4(),
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        createdAt: now,
        updatedAt: now,
        isFavorite: false,
      };
      onAdd(newItem);
    }
    resetForm();
  };

  const startEdit = (item: ProgrammingItem) => {
    setFormData({
      title: item.title,
      language: item.language,
      framework: item.framework,
      category: item.category,
      code: item.code,
      description: item.description,
      tags: item.tags.join(', '),
      sourceUrl: item.sourceUrl,
    });
    setEditingId(item.id);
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
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center text-2xl">
            💻
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Programación</h2>
            <p className="text-gray-400 text-sm">{items.length} recursos guardados</p>
          </div>
        </div>
      </motion.div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex-1 min-w-[200px]">
          <SearchBar value={search} onChange={setSearch} placeholder="Buscar código, título o etiquetas..." />
        </div>
        <select
          value={languageFilter}
          onChange={(e) => setLanguageFilter(e.target.value)}
          className="px-4 py-3 bg-[#12121a]/80 border border-red-500/20 rounded-xl text-white focus:outline-none focus:border-red-500/50"
        >
          <option value="">Todos los lenguajes</option>
          {LANGUAGES.map((lang) => (
            <option key={lang} value={lang}>{lang}</option>
          ))}
        </select>
        <ViewToggle view={view} onViewChange={setView} />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 rounded-xl text-white font-medium flex items-center gap-2 hover:shadow-lg hover:shadow-red-500/25 transition-all"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nuevo Recurso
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
              className="w-full max-w-2xl bg-[#12121a] border border-red-500/30 rounded-2xl p-6 max-h-[90vh] overflow-auto"
            >
              <h3 className="text-xl font-bold text-white mb-6">
                {editingId ? 'Editar Recurso' : 'Nuevo Recurso de Programación'}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Título *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-500"
                    placeholder="Ej: Hook personalizado para fetch"
                  />
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Lenguaje *</label>
                    <select
                      value={formData.language}
                      onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                      className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-500"
                    >
                      {LANGUAGES.map((lang) => (
                        <option key={lang} value={lang}>{lang}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Framework</label>
                    <select
                      value={formData.framework}
                      onChange={(e) => setFormData({ ...formData, framework: e.target.value })}
                      className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-500"
                    >
                      {FRAMEWORKS.map((fw) => (
                        <option key={fw} value={fw}>{fw}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Categoría</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as ProgrammingItem['category'] })}
                      className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-500"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.value} value={cat.value}>{cat.icon} {cat.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Descripción *</label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-500 resize-none"
                    placeholder="Describe para qué sirve este código..."
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Código</label>
                  <textarea
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    rows={6}
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-500 font-mono text-sm resize-none"
                    placeholder="// Pega tu código aquí..."
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Etiquetas (separadas por coma)</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-500"
                    placeholder="react, hooks, fetch, async"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">URL de fuente (opcional)</label>
                  <input
                    type="url"
                    value={formData.sourceUrl}
                    onChange={(e) => setFormData({ ...formData, sourceUrl: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-500"
                    placeholder="https://..."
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
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg text-white font-medium hover:shadow-lg hover:shadow-red-500/25 transition-all"
                  >
                    {editingId ? 'Guardar Cambios' : 'Crear Recurso'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      {filteredItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="text-6xl mb-4">💻</div>
          <h3 className="text-xl text-gray-400 mb-2">No hay recursos</h3>
          <p className="text-gray-500">Guarda tu primer snippet o recurso de programación</p>
        </motion.div>
      ) : view === 'cards' ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5 }}
              className="card-3d bg-[#12121a]/80 border border-red-500/20 rounded-xl p-5 hover:border-red-500/40 transition-all perspective-1000"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="text-2xl">{CATEGORIES.find(c => c.value === item.category)?.icon}</span>
                <div className="flex gap-2 items-center">
                  <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full">
                    {item.language}
                  </span>
                  <button
                    onClick={() => onUpdate(item.id, { isFavorite: !item.isFavorite })}
                    className={`text-lg ${item.isFavorite ? 'text-yellow-400' : 'text-gray-500 hover:text-yellow-400'}`}
                  >
                    {item.isFavorite ? '★' : '☆'}
                  </button>
                </div>
              </div>
              <h4 className="text-white font-semibold mb-2 line-clamp-1">{item.title}</h4>
              <p className="text-gray-400 text-sm mb-3 line-clamp-2">{item.description}</p>
              
              {item.code && (
                <div 
                  className="relative mb-3 cursor-pointer"
                  onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                >
                  <pre className={`bg-[#0a0a0f] rounded-lg p-3 text-xs text-gray-300 overflow-hidden ${expandedId === item.id ? 'max-h-96' : 'max-h-20'}`}>
                    <code>{item.code}</code>
                  </pre>
                  {item.code.split('\n').length > 3 && expandedId !== item.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#0a0a0f] to-transparent rounded-b-lg" />
                  )}
                </div>
              )}
              
              <div className="flex flex-wrap gap-1 mb-3">
                {item.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-orange-500/20 text-orange-400 text-xs rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              
              {item.framework !== 'Ninguno' && (
                <p className="text-xs text-gray-500 mb-3">Framework: {item.framework}</p>
              )}
              
              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-700">
                <button
                  onClick={() => startEdit(item)}
                  className="flex-1 px-3 py-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30 text-sm"
                >
                  Editar
                </button>
                <button
                  onClick={() => navigator.clipboard.writeText(item.code)}
                  className="flex-1 px-3 py-2 bg-orange-600/20 text-orange-400 rounded-lg hover:bg-orange-600/30 text-sm"
                >
                  Copiar
                </button>
                <button
                  onClick={() => onDelete(item.id)}
                  className="px-3 py-2 bg-gray-600/20 text-gray-400 rounded-lg hover:bg-gray-600/30 text-sm"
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
              <tr className="bg-[#12121a]/80 border-b border-red-500/20">
                <th className="px-4 py-3 text-left text-gray-400 font-medium">Título</th>
                <th className="px-4 py-3 text-left text-gray-400 font-medium">Categoría</th>
                <th className="px-4 py-3 text-left text-gray-400 font-medium">Lenguaje</th>
                <th className="px-4 py-3 text-left text-gray-400 font-medium">Framework</th>
                <th className="px-4 py-3 text-left text-gray-400 font-medium">Etiquetas</th>
                <th className="px-4 py-3 text-left text-gray-400 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-gray-800 hover:bg-red-500/5"
                >
                  <td className="px-4 py-3 text-white">{item.title}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full">
                      {CATEGORIES.find(c => c.value === item.category)?.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400">{item.language}</td>
                  <td className="px-4 py-3 text-gray-400">{item.framework}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 flex-wrap">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-orange-500/20 text-orange-400 text-xs rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => startEdit(item)} className="text-red-400 hover:text-red-300">✏️</button>
                      <button onClick={() => navigator.clipboard.writeText(item.code)} className="text-orange-400 hover:text-orange-300">📋</button>
                      <button onClick={() => onDelete(item.id)} className="text-gray-400 hover:text-gray-300">🗑️</button>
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
