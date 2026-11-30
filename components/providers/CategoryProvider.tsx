"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type CategoryContextValue = {
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
};

const CategoryContext = createContext<CategoryContextValue | undefined>(undefined);

export function CategoryProvider({ children }: { children: ReactNode }) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  return (
    <CategoryContext.Provider value={{selectedCategory, setSelectedCategory}}>
      {children}
    </CategoryContext.Provider>
  )
}

export function useSelectedCategory() {
  const context = useContext(CategoryContext);
  if (!context) {
    throw new Error("useSelectedCategory must be used within CategoryProvider");
  }
  return context;
}
