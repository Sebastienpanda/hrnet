import {create} from 'zustand';
import type {Employee} from "../types/employee.ts";

interface EmployeeState {
    employees: Employee[];
    addEmployee: (employee: Employee) => void;
    loadFromLocalStorage: () => void;
}

export const useEmployeeStore = create<EmployeeState>((set) => ({
    employees: [],
    addEmployee: (employee) => {
        set((state) => {
            const updated = [...state.employees, employee];
            localStorage.setItem('employees', JSON.stringify(updated));
            return {employees: updated};
        });
    },
    loadFromLocalStorage: () => {
        const saved = JSON.parse(localStorage.getItem('employees') ?? '[]');
        set({employees: saved});
    },
}));