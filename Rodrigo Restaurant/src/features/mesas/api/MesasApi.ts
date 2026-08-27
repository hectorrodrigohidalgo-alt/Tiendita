
import type { Sala} from "../../../shared/types/db/tables";
import { supabase } from "../../../shared/utils/supabase";

const tabla = "mesas";

export const mostrarMesasPorSalon = async (
    id_salon: Sala["id"],
) => {
    const { data, error } = await supabase
        .from(tabla)
        .select("*")
        .eq("id_salon", id_salon)
        .order("id", { ascending: true });
    if (error) {
        throw new Error(error.message);
    }
return data
};
