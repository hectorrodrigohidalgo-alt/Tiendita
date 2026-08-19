import { create } from "zustand";
import { supabase } from "../utils/supabase";

type AuthStore = {
    loginGoogle: () => Promise<void>;
    cerrarSesion: () => Promise<void>;

}

export const useAuthStore =
create<AuthStore>(()=>({
    loginGoogle: async () => {
        await supabase.auth.signInWithOAuth({
            provider:"google",
        });      
    },
    cerrarSesion: async() =>{
        await supabase.auth.signOut();
    }

}))

