import { trimSlash } from './runnerUtils.js';

export const DEFAULT_PISTON_URL = 'https://emkc.org/api/v2/piston';
export const STORAGE_KEY = 'kotlin-runner:browser-fallback';
export const THEME_KEY = 'kotlin-runner:theme';
export const AUTO_MAIN_KEY = 'kotlin-runner:auto-main';

export const api = {
  async loadExercisesResult() {
    try {
      const saved = await this.loadExercises();
      if (!Array.isArray(saved)) {
        return { exercises: null, warning: saved ? 'El archivo de ejercicios no tiene un formato valido.' : '' };
      }
      return { exercises: saved, warning: '' };
    } catch (error) {
      return {
        exercises: null,
        warning: `No se pudieron leer los ejercicios guardados: ${error.message || String(error)}`,
      };
    }
  },
  async loadExercises() {
    if (window.kotlinRunner) {
      const raw = await window.kotlinRunner.loadExercises();
      return raw ? JSON.parse(raw) : null;
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  },
  async saveExercises(exercises) {
    const raw = JSON.stringify(exercises, null, 2);
    if (window.kotlinRunner) return window.kotlinRunner.saveExercises(raw);
    localStorage.setItem(STORAGE_KEY, raw);
    return true;
  },
  async runtimes(serverUrl) {
    if (window.kotlinRunner) return window.kotlinRunner.runtimes(serverUrl);
    const response = await fetch(`${trimSlash(serverUrl || DEFAULT_PISTON_URL)}/runtimes`);
    if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);
    return response.json();
  },
  async execute(payload) {
    if (window.kotlinRunner) return window.kotlinRunner.execute(payload);
    const response = await fetch(`${trimSlash(payload.apiUrl || DEFAULT_PISTON_URL)}/execute`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language: 'kotlin',
        version: payload.version,
        files: [{ name: 'Main.kt', content: payload.code }],
        stdin: payload.stdin,
      }),
    });
    const text = await response.text();
    if (!response.ok) throw new Error(text);
    return JSON.parse(text);
  },
  async executeLocal(payload) {
    if (!window.kotlinRunner) throw new Error('El runner local solo esta disponible en Electron.');
    return window.kotlinRunner.executeLocal(payload);
  },
};
