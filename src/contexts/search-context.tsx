"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface SearchFilters {
  query: string;
  category: string;
  minPrice: number;
  maxPrice: number;
  location: string;
  sortBy: string;
}

interface SearchHistoryItem {
  query: string;
  timestamp: number;
}

interface SearchContextType {
  filters: SearchFilters;
  searchHistory: SearchHistoryItem[];
  updateFilters: (newFilters: Partial<SearchFilters>) => void;
  addToHistory: (query: string) => void;
  clearHistory: () => void;
  removeFromHistory: (timestamp: number) => void;
  resetFilters: () => void;
}

const defaultFilters: SearchFilters = {
  query: "",
  category: "",
  minPrice: 0,
  maxPrice: 10000,
  location: "",
  sortBy: "newest",
};

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<SearchFilters>(defaultFilters);
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);

  // Load search history from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedHistory = localStorage.getItem("searchHistory");
      if (savedHistory) {
        try {
          setSearchHistory(JSON.parse(savedHistory));
        } catch (error) {
          console.error("Failed to parse search history:", error);
        }
      }
    }
  }, []);

  // Save search history to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("searchHistory", JSON.stringify(searchHistory));
    }
  }, [searchHistory]);

  const updateFilters = (newFilters: Partial<SearchFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const addToHistory = (query: string) => {
    if (!query.trim()) return;
    
    const newItem: SearchHistoryItem = {
      query: query.trim(),
      timestamp: Date.now(),
    };

    setSearchHistory(prev => {
      // Remove duplicates and keep only the latest 10 searches
      const filtered = prev.filter(item => item.query !== query);
      return [newItem, ...filtered].slice(0, 10);
    });
  };

  const clearHistory = () => {
    setSearchHistory([]);
  };

  const removeFromHistory = (timestamp: number) => {
    setSearchHistory(prev => prev.filter(item => item.timestamp !== timestamp));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  return (
    <SearchContext.Provider
      value={{
        filters,
        searchHistory,
        updateFilters,
        addToHistory,
        clearHistory,
        removeFromHistory,
        resetFilters,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error("useSearch must be used within a SearchProvider");
  }
  return context;
} 