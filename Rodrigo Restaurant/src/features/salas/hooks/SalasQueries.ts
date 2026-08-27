import { useQuery } from "@tanstack/react-query"
import { mostrarSalonesPorSucursal } from "../api/SalasApi"
import { useEffect } from "react"
import { useSalonesStore } from "../store/SalasStore"

export const mostrarSalonesPorSucursalQuery = ()=>{
    const itemSelect = useSalonesStore((s)=>s.itemSelect)
    const setItemSelect = useSalonesStore((s)=>s.setItemSelect)
    const query = useQuery({
        queryKey:["salones-por-sucursal"],
        queryFn:()=>mostrarSalonesPorSucursal(1)
    })
    useEffect(()=>{
        if(!itemSelect && query.data?.length){
            setItemSelect(query.data[0])
        }
    },[query.data?.length])
    return query;
}   