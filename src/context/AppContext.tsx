// src/context/AppContext.tsx
import React, { createContext, useState, useEffect, useContext } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { nanoid } from 'nanoid/non-secure';
import { format } from 'date-fns';

export interface Planner {
  id: string;
  name: string;
  color: string | null;
  description: string;
  date: string;
  status: boolean;
  createdAt: string;
}

export interface AppContextType {
  planners: Planner[];
  addPlanner: (plannerData: Omit<Planner, "id" | "createdAt">) => void;
  deletePlanner: (id: string) => void;
  updatePlanner: (updateData: Partial<Planner>, id: string) => void;
  changeStatus: (id: string) => void;

  resetDate: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [planners, setPlanners] = useState<Planner[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const storedPlanners = await AsyncStorage.getItem("planners");
        if (storedPlanners) setPlanners(JSON.parse(storedPlanners));
      } catch (error) {
        console.error("Failed to load data:", error);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem("planners", JSON.stringify(planners));
      } catch (error) {
        console.error("Failed to save data:", error);
      }
    };
    saveData();
  }, [planners]);

  const addPlanner = (plannerData: Omit<Planner, 'id' | 'createdAt'>) => {
    const newPlanner = {
      ...plannerData,
      id: nanoid(),
      createdAt: format(new Date(), 'yyyy.MM.dd')
    };
    setPlanners((prev) => [...prev, newPlanner]);
  };

  const deletePlanner = (id: string) => {
    setPlanners((prev) => prev.filter((planner) => planner.id !== id));
  };

  const updatePlanner = (updateData: Partial<Planner>, id: string) => {
    setPlanners((prev) =>
      prev.map((planner) =>
        planner.id === id ? { ...planner, ...updateData } : planner,
      ),
    );
  };

  const changeStatus = (id: string) => {
    const nowStatus = planners.find(item => item.id === id);
    if (!nowStatus) return;
    setPlanners((prev) =>
      prev.map((planner) =>
        planner.id === id ? { ...planner, status: !nowStatus.status } : planner,
      ),
    );
  };

  const resetDate = async () => {
    setPlanners([]);
    await AsyncStorage.clear();
  };

  const value: AppContextType = {
    planners,
    addPlanner,
    deletePlanner,
    updatePlanner,
    changeStatus,

    resetDate,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
};
