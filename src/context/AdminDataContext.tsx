import React, { createContext, useContext, ReactNode } from "react";
import { useAdminData } from "../hooks/useAdminData";
import { PortfolioData } from "../types/adminData";

interface AdminDataContextProps {
  data: PortfolioData;
  updateSection: (sectionName: keyof PortfolioData, newData: any) => void;
  saveAllChanges: () => Promise<void>;
  generateId: () => string; // ✅ <-- AJOUT ICI
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  fetchData: () => Promise<void>;
}

const AdminDataContext = createContext<AdminDataContextProps | undefined>(undefined);

export const AdminDataProvider = ({ children }: { children: ReactNode }) => {
  const {
    data,
    updateSection,
    saveAllChanges,
    generateId, // ✅ <-- On récupère aussi depuis le hook
    isLoading,
    isSaving,
    error,
    fetchData,
  } = useAdminData();

  return (
    <AdminDataContext.Provider
      value={{
        data,
        updateSection,
        saveAllChanges,
        generateId, // ✅ <-- On expose ici
        isLoading,
        isSaving,
        error,
        fetchData,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
};

export const useAdminContext = () => {
  const context = useContext(AdminDataContext);
  if (!context) {
    throw new Error("useAdminContext must be used within an AdminDataProvider");
  }
  return context;
};
