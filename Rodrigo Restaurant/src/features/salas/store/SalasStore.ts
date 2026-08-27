import { create } from "zustand";
import type { Sala } from "../../../shared/types/db/tables";

type SalasStore = {
    itemSelect: Sala | null;
    setItemSelect :(p:Sala | null) => void;
}

export const useSalonesStore = create<SalasStore>((set)=>(
    {
        itemSelect:null,
        setItemSelect:(p) =>set({itemSelect:p})
    }
))