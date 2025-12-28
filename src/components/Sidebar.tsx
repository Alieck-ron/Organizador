import { motion } from 'framer-motion';
import { CustomSection } from '../types';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  customSections: CustomSection[];
  onCreateSection: () => void;
}

export const Sidebar = ({ activeSection, onSectionChange, customSections, onCreateSection }: SidebarProps) => {
  const defaultSections = [
    { id: 'prompts', name: 'Prompts IA', icon: '🤖', color: 'blue' },
    { id: 'programming', name: 'Programación', icon: '💻', color: 'red' },
  ];

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-64 min-h-screen bg-[#12121a]/90 backdrop-blur-xl border-r border-blue-500/20 p-4 flex flex-col"
    >
      {/* Logo */}
      <motion.div
        className="mb-8 text-center"
        whileHover={{ scale: 1.05 }}
      >
        <h1 className="text-2xl font-bold text-gradient">NexusOrganizer</h1>
        <p className="text-gray-500 text-xs mt-1">Tu organizador digital</p>
      </motion.div>

      {/* SVG Decoration */}
      <svg className="w-full h-16 mb-6" viewBox="0 0 200 50">
        <motion.path
          d="M0,25 Q50,5 100,25 T200,25"
          fill="none"
          stroke="url(#lineGrad)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
      </svg>

      {/* Default Sections */}
      <div className="space-y-2">
        <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">Secciones</p>
        {defaultSections.map((section) => (
          <motion.button
            key={section.id}
            onClick={() => onSectionChange(section.id)}
            whileHover={{ x: 5, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeSection === section.id
                ? `bg-gradient-to-r ${section.color === 'blue' ? 'from-blue-600/30 to-blue-500/10' : 'from-red-600/30 to-red-500/10'} border border-${section.color}-500/50`
                : 'hover:bg-white/5 border border-transparent'
            }`}
          >
            <span className="text-xl">{section.icon}</span>
            <span className={`font-medium ${activeSection === section.id ? 'text-white' : 'text-gray-400'}`}>
              {section.name}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Custom Sections */}
      {customSections.length > 0 && (
        <div className="mt-6 space-y-2">
          <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">Secciones Personalizadas</p>
          {customSections.map((section) => (
            <motion.button
              key={section.id}
              onClick={() => onSectionChange(`custom-${section.id}`)}
              whileHover={{ x: 5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeSection === `custom-${section.id}`
                  ? 'bg-gradient-to-r from-purple-600/30 to-purple-500/10 border border-purple-500/50'
                  : 'hover:bg-white/5 border border-transparent'
              }`}
            >
              <span className="text-xl">{section.icon}</span>
              <span className={`font-medium ${activeSection === `custom-${section.id}` ? 'text-white' : 'text-gray-400'}`}>
                {section.name}
              </span>
            </motion.button>
          ))}
        </div>
      )}

      {/* Add Section Button */}
      <motion.button
        onClick={onCreateSection}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="mt-6 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-dashed border-gray-600 hover:border-blue-500 text-gray-500 hover:text-blue-400 transition-all"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        <span>Nueva Sección</span>
      </motion.button>

      {/* Export/Import */}
      <div className="mt-auto pt-6 border-t border-gray-800">
        <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">Datos</p>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const data = localStorage.getItem('nexus_prompts') || '[]';
              const prog = localStorage.getItem('nexus_programming') || '[]';
              const custom = localStorage.getItem('nexus_custom_sections') || '[]';
              const exportData = JSON.stringify({ prompts: JSON.parse(data), programming: JSON.parse(prog), customSections: JSON.parse(custom) }, null, 2);
              const blob = new Blob([exportData], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'nexus_backup.json';
              a.click();
            }}
            className="flex-1 px-3 py-2 rounded-lg bg-blue-600/20 text-blue-400 text-sm hover:bg-blue-600/30 transition-all"
          >
            Exportar
          </motion.button>
          <motion.label
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 px-3 py-2 rounded-lg bg-purple-600/20 text-purple-400 text-sm hover:bg-purple-600/30 transition-all cursor-pointer text-center"
          >
            Importar
            <input
              type="file"
              accept=".json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (ev) => {
                    try {
                      const data = JSON.parse(ev.target?.result as string);
                      if (data.prompts) localStorage.setItem('nexus_prompts', JSON.stringify(data.prompts));
                      if (data.programming) localStorage.setItem('nexus_programming', JSON.stringify(data.programming));
                      if (data.customSections) localStorage.setItem('nexus_custom_sections', JSON.stringify(data.customSections));
                      window.location.reload();
                    } catch {
                      alert('Error al importar datos');
                    }
                  };
                  reader.readAsText(file);
                }
              }}
            />
          </motion.label>
        </div>
      </div>
    </motion.aside>
  );
};
