import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { CustomSection, CustomField } from '../types';

interface CreateSectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (section: CustomSection) => void;
}

const ICONS = ['📁', '📋', '📌', '🎯', '📚', '🔖', '📊', '🗂️', '💼', '🎨', '🔬', '📝', '🌟', '🔧', '📈'];
const COLORS = ['#3b82f6', '#ef4444', '#22c55e', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316'];

export const CreateSectionModal = ({ isOpen, onClose, onCreate }: CreateSectionModalProps) => {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('📁');
  const [color, setColor] = useState('#3b82f6');
  const [fields, setFields] = useState<CustomField[]>([
    { id: uuidv4(), name: 'Título', type: 'text', required: true },
    { id: uuidv4(), name: 'Descripción', type: 'textarea', required: false },
  ]);

  const addField = () => {
    setFields([...fields, { id: uuidv4(), name: '', type: 'text', required: false }]);
  };

  const updateField = (id: string, updates: Partial<CustomField>) => {
    setFields(fields.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const removeField = (id: string) => {
    if (fields.length > 1) {
      setFields(fields.filter(f => f.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newSection: CustomSection = {
      id: uuidv4(),
      name: name.trim(),
      icon,
      color,
      fields: fields.filter(f => f.name.trim()),
      items: [],
      createdAt: new Date().toISOString(),
    };

    onCreate(newSection);
    onClose();
    resetForm();
  };

  const resetForm = () => {
    setName('');
    setIcon('📁');
    setColor('#3b82f6');
    setFields([
      { id: uuidv4(), name: 'Título', type: 'text', required: true },
      { id: uuidv4(), name: 'Descripción', type: 'textarea', required: false },
    ]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-2xl bg-[#12121a] border border-purple-500/30 rounded-2xl p-6 max-h-[90vh] overflow-auto"
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="text-2xl">✨</span>
              Crear Nueva Sección
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-400 text-sm mb-2">Nombre de la sección *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                  placeholder="Ej: Ideas de Proyectos"
                />
              </div>
              
              <div>
                <label className="block text-gray-400 text-sm mb-2">Icono</label>
                <div className="flex flex-wrap gap-2">
                  {ICONS.map((i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setIcon(i)}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-all ${
                        icon === i ? 'bg-purple-500/30 ring-2 ring-purple-500' : 'bg-[#1a1a2e] hover:bg-[#252540]'
                      }`}
                    >
                      {i}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-gray-400 text-sm mb-2">Color</label>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`w-10 h-10 rounded-lg transition-all ${
                        color === c ? 'ring-2 ring-white ring-offset-2 ring-offset-[#12121a]' : ''
                      }`}
                      style={{ background: c }}
                    />
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-gray-400 text-sm mb-2">Campos de la sección</label>
                <div className="space-y-3">
                  {fields.map((field) => (
                    <motion.div
                      key={field.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex gap-3 items-center"
                    >
                      <input
                        type="text"
                        value={field.name}
                        onChange={(e) => updateField(field.id, { name: e.target.value })}
                        placeholder="Nombre del campo"
                        className="flex-1 px-3 py-2 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white text-sm focus:outline-none"
                      />
                      <select
                        value={field.type}
                        onChange={(e) => updateField(field.id, { type: e.target.value as CustomField['type'] })}
                        className="px-3 py-2 bg-[#1a1a2e] border border-gray-700 rounded-lg text-white text-sm focus:outline-none"
                      >
                        <option value="text">Texto</option>
                        <option value="textarea">Texto largo</option>
                        <option value="url">URL</option>
                        <option value="date">Fecha</option>
                        <option value="rating">Valoración</option>
                        <option value="tags">Etiquetas</option>
                      </select>
                      <label className="flex items-center gap-1 text-gray-400 text-sm">
                        <input
                          type="checkbox"
                          checked={field.required}
                          onChange={(e) => updateField(field.id, { required: e.target.checked })}
                          className="accent-purple-500"
                        />
                        Requerido
                      </label>
                      {fields.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeField(field.id)}
                          className="px-2 py-2 text-red-400 hover:text-red-300"
                        >
                          ✕
                        </button>
                      )}
                    </motion.div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={addField}
                  className="mt-3 px-4 py-2 text-purple-400 hover:text-purple-300 text-sm flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Agregar campo
                </button>
              </div>

              <div className="flex gap-4 pt-4 border-t border-gray-700">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-4 py-3 bg-gray-700 rounded-lg text-white hover:bg-gray-600 transition-all"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all"
                >
                  Crear Sección
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
