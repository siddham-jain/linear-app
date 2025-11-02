import { create } from 'zustand';

export interface Label {
   id: string;
   name: string;
   color: string;
}

interface LabelsState {
   labels: Label[];
   addLabel: (label: Label) => void;
}

export const useLabelsStore = create<LabelsState>((set) => ({
   labels: [],
   addLabel: (label) => set((state) => ({ labels: [...state.labels, label] })),
}));
