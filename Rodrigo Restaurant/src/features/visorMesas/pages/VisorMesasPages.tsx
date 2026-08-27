import { useSalonesStore } from "../../salas/store/SalasStore";
import { useAuthStore, useSubscription } from "../../../shared/store/auth.store";
import { mostrarSalonesPorSucursalQuery } from "../../salas/hooks/SalasQueries";
import { mostrarMesasPorSalonQuery } from "../../mesas/hooks/MesasQueries";

export const VisorMesasPages = () => {
    const user = useSubscription((s) => s.user)
    const itemSelectSalones = useSalonesStore((s) => s.itemSelect);
    const setItemSelectSalones = useSalonesStore((s) => s.setItemSelect);
    const cerrarsesion = useAuthStore(s => s.cerrarSesion)
    const { data: dataSalonesPorSucursal } = mostrarSalonesPorSucursalQuery()
    const { data: dataMesasPorSalon } = mostrarMesasPorSalonQuery();

    return (
        <div className="h-screen bg-amber-300 text-black">
            {user?.email}
            <span>VisorMesasPages</span>
            <button className="bg-red-400" onClick={cerrarsesion}>Cerrar Sesion</button>
            {
                dataSalonesPorSucursal?.map((Sala) => (
                    <div key={Sala.id} onClick={() => setItemSelectSalones(Sala)}>
                        <h2>{Sala.nombre}</h2>
                    </div>
                ))
            }
            Salon Seleccionado: {itemSelectSalones?.nombre}

            {
                dataMesasPorSalon?.map((mesas) => (
                    <div key={mesas.id}>
                        <h2>{mesas.nombre}</h2>
                    </div>
                ))
            }

        </div>
    );
}