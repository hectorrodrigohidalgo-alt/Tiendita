import { create } from "zustand";
import { supabase } from "../utils/supabase";
import type { User, Subscription } from "@supabase/supabase-js"

type AuthStore = {
    loginGoogle: () => Promise<void>;
    cerrarSesion: () => Promise<void>;

}

export const useAuthStore =
    create<AuthStore>(() => ({
        loginGoogle: async () => {
            await supabase.auth.signInWithOAuth({
                provider: "google",
            });
        },
        cerrarSesion: async () => {
            await supabase.auth.signOut();
        }

    }))

type SuscriptionStore = {
    user: User | null;
    authSub: Subscription | null;
    setUser: (user: User | null) => void;
    init: () => Promise<void>;
    destroy: () => void;
}

export const useSubscription = create<SuscriptionStore>((set, get) => ({
    user: null,
    authSub: null,
    setUser: (user) => set({ user }),
    init: async () => {
        if (get().authSub) return;
        try {
            const {
                data: { session },
            } = await supabase.auth.getSession();
            set({ user: session?.user || null });
        } catch (e: any) {
            const isAbort =
                e?.name === "AbortError" ||
                String(e?.message ?? "")
                    .toLocaleLowerCase()
                    .includes("aborted");
            if (isAbort) {
                try {
                    const {
                        data: { user },
                    } = await supabase.auth.getUser();
                    set({ user: user || null });
                } catch (e) {
                    set({ user: null });
                }
            } else {
                throw e;
            }
        }
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            const user = session?.user || null;
            set({ user });
        });
        set({ authSub: subscription });
    },
    destroy: () => {
        const sub = get().authSub;
    },
}));