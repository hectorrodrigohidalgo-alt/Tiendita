import { useAuthStore, useSubscription } from "../../../shared/store/auth.store";

export const VisorMesasPages = () => {
    const user = useSubscription((s)=>s.user)
    const cerrarsesion = useAuthStore(s => s.cerrarSesion)
    return (
        <div className="h-screen bg-amber-300 text-black">
            {user?.email}
            <span>VisorMesasPages</span>
            <button className="bg-red-400" onClick={cerrarsesion}>Cerrar Sesion</button>
        </div>
    );
}