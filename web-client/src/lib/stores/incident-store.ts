import { Incident, IncidentFilter, IncidentStatus } from "@/types/incidents";
import { create } from "zustand";


interface IncidentStore {
    items : Incident[];


    clearIncidentss: () => void;
}

export const useIncidentStore = create<IncidentStore>((set)=>({
    items:[],

    clearIncidentss:() => set({items:[]})
}));


export const useIncidentUIStore = create<{
    filter: IncidentFilter | undefined;
    setFilter: (filter: IncidentFilter | undefined) => void;
    statusFilter: IncidentStatus | 'all';
    setStatusFilter: (status: IncidentStatus | 'all') => void;
}>((set)=>({
    statusFilter: 'all',
    setStatusFilter: (status) => set({statusFilter: status}),
    filter: undefined,
    setFilter: (filter) => set({filter})
}));