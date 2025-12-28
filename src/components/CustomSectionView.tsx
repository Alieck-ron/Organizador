import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { CustomSection, CustomItem, ViewMode } from '../types';
import { SearchBar } from './SearchBar';
import { ViewToggle } from './ViewToggle';

interface CustomSectionViewProps {
  section: CustomSection;
  onUpdateSection: (updates: Partial<CustomSection>) => void;
  onDeleteSection: () => void;
}

export const CustomSectionView = ({ section, onUpdateSection, onDeleteSection }: CustomSectionViewProps) => {
  const [view, setView] = useState<ViewMode>('cards');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});

  const filteredItems = useMemo(() => {
    return section.items.filter((item) => {
      if (search === '') return true;
      const searchLower = search.toLowerCase();
      return Object.values(item.data).some(val => 
        String(val).toLowerCase().includes(searchLower)
      ) || item.tags.some(t => t.toLowerCase().includes(searchLower));
    });
  }, [section.items, search]);

  const resetForm = () => {
    setFormData({});
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString();
    
    if (editingId) {
      const updatedItems = section.items.map(item => 
        item.id === editingId 
          ? { ...item, data: formData, tags: (formData.tags || '').split(',').map(t => t.trim()).filter(Boolean), updatedAt: now }
          : item
      );
      onUpdateSection({ items: updatedItems });
    } else {
      const newItem: CustomItem = {
        id: uuidv4(),
        data: formData,
        tags: (formData.tags || '').split(',').map(t => t.trim()).filter(Boolean),
        createdAt: now,
        updatedAt: now,
        isFavorite: false,
      };
      onUpdateSection({ items: [newItem, ...section.items] });
    }
    resetForm();
  };

  const startEdit = (item: CustomItem) => {
    setFormData({ ...item.data, tags: item.tags.join(', ') });
    setEditingId(item.id);
    setShowForm(true);
  };

  const deleteItem = (id: string) => {
    onUpdateSection({ items: section.items.filter(i => i.id !== id) });
  };

  const toggleFavorite = (id: string) => {
    const updatedItems = section.items.map(item => 
      item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
    );
    onUpdateSection({ items: updatedItems });
  };

  return (
    <div className="flex-1 p-6 overflow-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 mb-2">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ background: `linear-gradient(135deg, ${section.color}, ${section.color}80)` }}
            >
              {section.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{section.name}</h2>
              <p className="text-gray-400 text-sm">{section.items.length} elementos</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onDeleteSection}
            className="px-4 py-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30 text-sm"
          >
            Eliminar Sección
          </motion.button>
        </div>
      </motion.div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex-1 min-w-[200px]">
          <SearchBar value={search} onChange={setSearch} placeholder="Buscar..." />
        </div>
        <ViewToggle view={view} onViewChange={setView} />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="px-6 py-3 rounded-xl text-white font-medium flex items-center gap-2 hover:shadow-lg transition-all"
          style={{ background: `linear-gradient(135deg, ${section.color}, ${section.color}80)` }}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nuevo Elemento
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
              className="w-full max-w-2xl bg-[#12121a] border rounded-2xl p-6 max-h-[90vh] overflow-auto"
              style={{ borderColor: `${section.color}50` }}
            >
              <h3 className="text-xl font-bold text-white mb-6">
                {editingId ? 'Editar Elemento' : 'Nuevo Elemento'}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                {section.fields.map((field) => (
                  <div key={field.id}>
                    <label className="block text-gray-400 text-sm mb-2">
                      {field.name} {field.required && '*'}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        required={field.required}
                        value={formData[field.id] || ''}
                        onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                        rows={3}
                        className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none"
                        style={{ '--tw-ring-color': section.color } as React.CSSProperties}
                      />
                    ) : field.type === 'select' ? (
                      <select
                        required={field.required}
                        value={formData[field.id] || ''}
                        onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                        className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none"
                      >
                        <option value="">Seleccionar...</option>
                        {field.options?.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : field.type === 'rating' ? (
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={formData[field.id] || 5}
                        onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                        className="w-full"
                      />
                    ) : (
                      <input
                        type={field.type === 'url' ? 'url' : field.type === 'date' ? 'date' : 'text'}
                        required={field.required}
                        value={formData[field.id] || ''}
                        onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                        className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none"
                      />
                    )}
                  </div>
                ))}
                
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Etiquetas (separadas por coma)</label>
                  <input
                    type="text"
                    value={formData.tags || ''}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none"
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
                    className="flex-1 px-4 py-3 rounded-lg text-white font-medium transition-all"
                    style={{ background: section.color }}
                  >
                    {editingId ? 'Guardar' : 'Crear'}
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
          <div className="text-6xl mb-4">{section.icon}</div>
          <h3 className="text-xl text-gray-400 mb-2">No hay elementos</h3>
          <p className="text-gray-500">Crea tu primer elemento en esta sección</p>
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
              className="card-3d bg-[#12121a]/80 rounded-xl p-5 transition-all perspective-1000"
              style={{ border: `1px solid ${section.color}30` }}
            >
              <div className="flex justify-between items-start mb-3">
                <span className="text-2xl">{section.icon}</span>
                <button
                  onClick={() => toggleFavorite(item.id)}
                  className={`text-lg ${item.isFavorite ? 'text-yellow-400' : 'text-gray-500 hover:text-yellow-400'}`}
                >
                  {item.isFavorite ? '★' : '☆'}
                </button>
              </div>
              
              {section.fields.slice(0, 3).map((field) => (
                <div key={field.id} className="mb-2">
                  <span className="text-gray-500 text-xs">{field.name}:</span>
                  <p className="text-white text-sm line-clamp-2">{item.data[field.id] || '-'}</p>
                </div>
              ))}
              
              <div className="flex flex-wrap gap-1 mb-3">
                {item.tags.slice(0, 3).map((tag) => (
                  <span 
                    key={tag} 
                    className="px-2 py-1 text-xs rounded-full"
                    style={{ background: `${section.color}30`, color: section.color }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-700">
                <button
                  onClick={() => startEdit(item)}
                  className="flex-1 px-3 py-2 rounded-lg text-sm"
                  style={{ background: `${section.color}20`, color: section.color }}
                >
                  Editar
                </button>
                <button
                  onClick={() => deleteItem(item.id)}
                  className="px-3 py-2 bg-red-600/20 text-red-400 rounded-lg text-sm"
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
              <tr className="bg-[#12121a]/80" style={{ borderBottom: `1px solid ${section.color}30` }}>
                {section.fields.map((field) => (
                  <th key={field.id} className="px-4 py-3 text-left text-gray-400 font-medium">
                    {field.name}
                  </th>
                ))}
                <th className="px-4 py-3 text-left text-gray-400 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-gray-800"
                >
                  {section.fields.map((field) => (
                    <td key={field.id} className="px-4 py-3 text-white">
                      {item.data[field.id] || '-'}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => startEdit(item)} style={{ color: section.color }}>✏️</button>
                      <button onClick={() => deleteItem(item.id)} className="text-red-400">🗑️</button>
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
