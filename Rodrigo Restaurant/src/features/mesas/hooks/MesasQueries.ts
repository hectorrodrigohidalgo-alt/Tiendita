import { useQuery } from "@tanstack/react-query"
import { useEffect } from "react"
import { mostrarMesasPorSalon } from "../api/MesasApi"
import { useSalonesStore } from "../../salas/store/SalasStore"


export const mostrarMesasPorSalonQuery = ()=>{
    const itemSelect = useSalonesStore((s)=>s.itemSelect)
    const query = useQuery({
        queryKey:["mesas-por-salon",{id_salon:itemSelect?.id}],
        queryFn:()=>mostrarMesasPorSalon(itemSelect?.id || 0),enabled:!!itemSelect
    });
    return query
}   