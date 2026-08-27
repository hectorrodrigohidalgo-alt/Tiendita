
import type { Sucursal } from "../../../shared/types/db/tables";
import { supabase } from "../../../shared/utils/supabase";

const tabla = "salas";

export const mostrarSalonesPorSucursal = async (
    id_sucursal: Sucursal["id"],
) => {
    const { data, error } = await supabase
        .from(tabla)
        .select("*")
        .eq("id_sucursal", id_sucursal)
        .order("id", { ascending: true });
    if (error) {
        throw new Error(error.message);
    }
return data
};
