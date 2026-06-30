export interface PromptHistoryItem {
  id: string;
  input: string;
  output: string;
  mode: string;
  timestamp: number;
}

const STORAGE_KEY = "promptboost_history";

export const storageUtils = {
  getHistory: (): PromptHistoryItem[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  addToHistory: (item: Omit<PromptHistoryItem, "id" | "timestamp">) => {
    try {
      const history = storageUtils.getHistory();
      const newItem: PromptHistoryItem = {
        ...item,
        id: Date.now().toString(),
        timestamp: Date.now(),
      };
      history.unshift(newItem);
      // Keep only last 50 items
      const limited = history.slice(0, 50);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(limited));
      return newItem;
    } catch {
      return null;
    }
  },

  deleteFromHistory: (id: string) => {
    try {
      const history = storageUtils.getHistory();
      const filtered = history.filter((item) => item.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    } catch {
      // Silent fail
    }
  },

  clearHistory: () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Silent fail
    }
  },
};
