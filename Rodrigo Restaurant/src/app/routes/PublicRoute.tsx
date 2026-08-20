import { Navigate } from "react-router-dom";
import { useSubscription } from "../../shared/store/auth.store";

type Props = { children: React.ReactNode };
export function PublicRoute({ children }: Props) {
    const user = useSubscription((s)=>s.user);
    if (user) return <Navigate to="/" replace />; 
    return (
        <>
            {children}
        </>
    )
}
