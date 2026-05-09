// src/store/useStore.js
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { isFormula, extractDependencies } from '../engine/parser';
import { evaluateFormula } from '../engine/evaluator';
import { getRecalculationOrder } from '../engine/graph';

const updateGraphEdges = (cells, id, oldDeps, newDeps) => {
  const nextCells = { ...cells };
  oldDeps.forEach((depId) => {
    if (nextCells[depId]) {
      nextCells[depId] = {
        ...nextCells[depId],
        dependents: nextCells[depId].dependents.filter((d) => d !== id),
      };
    }
  });
  newDeps.forEach((depId) => {
    if (!nextCells[depId]) {
      nextCells[depId] = { id: depId, value: '', computed: '', dependencies: [], dependents: [], error: null };
    }
    if (!nextCells[depId].dependents.includes(id)) {
      nextCells[depId] = {
        ...nextCells[depId],
        dependents: [...nextCells[depId].dependents, id],
      };
    }
  });
  return nextCells;
};

export const useStore = create(
  persist(
    (set) => ({
      cells: {},
      past: [],
      future: [],
      rows: 10,
      cols: 10,
      theme: 'light', // Default theme

      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      addRow: () => set((state) => ({ rows: state.rows + 1 })),
      addColumn: () => set((state) => ({ cols: state.cols + 1 })),
      
      undo: () => set((state) => {
        if (state.past.length === 0) return state;
        const previousState = state.past[state.past.length - 1];
        const newPast = state.past.slice(0, state.past.length - 1);
        return {
          past: newPast,
          cells: previousState,
          future: [state.cells, ...state.future],
        };
      }),

      redo: () => set((state) => {
        if (state.future.length === 0) return state;
        const nextState = state.future[0];
        const newFuture = state.future.slice(1);
        return {
          past: [...state.past, state.cells],
          cells: nextState,
          future: newFuture,
        };
      }),

      setCellValue: (id, rawValue) => set((state) => {
        if (state.cells[id] && state.cells[id].value === rawValue) return state; 
        const newPast = [...state.past, state.cells];

        const isForm = isFormula(rawValue);
        const newDependencies = isForm ? extractDependencies(rawValue) : [];
        const oldDependencies = state.cells[id]?.dependencies || [];

        let nextCells = updateGraphEdges(state.cells, id, oldDependencies, newDependencies);

        nextCells[id] = {
          ...(nextCells[id] || { dependents: [] }),
          id,
          value: rawValue,
          dependencies: newDependencies,
          error: null,
        };

        const { order, hasCycle } = getRecalculationOrder(id, nextCells);

        if (hasCycle) {
          nextCells[id].computed = "#CIRCULAR";
          nextCells[id].error = "#CIRCULAR";
          return { cells: nextCells, past: newPast, future: [] };
        }

        order.forEach((nodeId) => {
          const cell = nextCells[nodeId];
          const updatedCell = { ...cell }; 

          if (isFormula(updatedCell.value)) {
            try {
              updatedCell.computed = evaluateFormula(updatedCell.value, nextCells);
              updatedCell.error = null;
            } catch (err) {
              updatedCell.computed = err.message || "#ERROR";
              updatedCell.error = err.message || "#ERROR";
            }
          } else {
            updatedCell.computed = updatedCell.value;
          }
          nextCells[nodeId] = updatedCell;
        });

        return { cells: nextCells, past: newPast, future: [] };
      }),
    }),
    {
      name: 'spreadsheet-storage',
      storage: createJSONStorage(() => localStorage),
      // CRITICAL FIX: Ensure theme is included here so it survives refreshes
      partialize: (state) => ({ 
        cells: state.cells, 
        rows: state.rows, 
        cols: state.cols,
        theme: state.theme 
      }),
    }
  )
);