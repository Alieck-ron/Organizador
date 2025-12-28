import { PromptItem, ProgrammingItem, CustomSection } from '../types';

const STORAGE_KEYS = {
  PROMPTS: 'nexus_prompts',
  PROGRAMMING: 'nexus_programming',
  CUSTOM_SECTIONS: 'nexus_custom_sections',
};

// Prompts
export const getPrompts = (): PromptItem[] => {
  const data = localStorage.getItem(STORAGE_KEYS.PROMPTS);
  return data ? JSON.parse(data) : [];
};

export const savePrompts = (prompts: PromptItem[]): void => {
  localStorage.setItem(STORAGE_KEYS.PROMPTS, JSON.stringify(prompts));
};

export const addPrompt = (prompt: PromptItem): void => {
  const prompts = getPrompts();
  prompts.unshift(prompt);
  savePrompts(prompts);
};

export const updatePrompt = (id: string, updates: Partial<PromptItem>): void => {
  const prompts = getPrompts();
  const index = prompts.findIndex(p => p.id === id);
  if (index !== -1) {
    prompts[index] = { ...prompts[index], ...updates, updatedAt: new Date().toISOString() };
    savePrompts(prompts);
  }
};

export const deletePrompt = (id: string): void => {
  const prompts = getPrompts().filter(p => p.id !== id);
  savePrompts(prompts);
};

// Programming
export const getProgramming = (): ProgrammingItem[] => {
  const data = localStorage.getItem(STORAGE_KEYS.PROGRAMMING);
  return data ? JSON.parse(data) : [];
};

export const saveProgramming = (items: ProgrammingItem[]): void => {
  localStorage.setItem(STORAGE_KEYS.PROGRAMMING, JSON.stringify(items));
};

export const addProgrammingItem = (item: ProgrammingItem): void => {
  const items = getProgramming();
  items.unshift(item);
  saveProgramming(items);
};

export const updateProgrammingItem = (id: string, updates: Partial<ProgrammingItem>): void => {
  const items = getProgramming();
  const index = items.findIndex(p => p.id === id);
  if (index !== -1) {
    items[index] = { ...items[index], ...updates, updatedAt: new Date().toISOString() };
    saveProgramming(items);
  }
};

export const deleteProgrammingItem = (id: string): void => {
  const items = getProgramming().filter(p => p.id !== id);
  saveProgramming(items);
};

// Custom Sections
export const getCustomSections = (): CustomSection[] => {
  const data = localStorage.getItem(STORAGE_KEYS.CUSTOM_SECTIONS);
  return data ? JSON.parse(data) : [];
};

export const saveCustomSections = (sections: CustomSection[]): void => {
  localStorage.setItem(STORAGE_KEYS.CUSTOM_SECTIONS, JSON.stringify(sections));
};

export const addCustomSection = (section: CustomSection): void => {
  const sections = getCustomSections();
  sections.push(section);
  saveCustomSections(sections);
};

export const updateCustomSection = (id: string, updates: Partial<CustomSection>): void => {
  const sections = getCustomSections();
  const index = sections.findIndex(s => s.id === id);
  if (index !== -1) {
    sections[index] = { ...sections[index], ...updates };
    saveCustomSections(sections);
  }
};

export const deleteCustomSection = (id: string): void => {
  const sections = getCustomSections().filter(s => s.id !== id);
  saveCustomSections(sections);
};

// Export data as JSON (simulating CSV/Excel export)
export const exportData = (): string => {
  const data = {
    prompts: getPrompts(),
    programming: getProgramming(),
    customSections: getCustomSections(),
    exportedAt: new Date().toISOString(),
  };
  return JSON.stringify(data, null, 2);
};

// Import data from JSON
export const importData = (jsonString: string): boolean => {
  try {
    const data = JSON.parse(jsonString);
    if (data.prompts) savePrompts(data.prompts);
    if (data.programming) saveProgramming(data.programming);
    if (data.customSections) saveCustomSections(data.customSections);
    return true;
  } catch {
    return false;
  }
};
