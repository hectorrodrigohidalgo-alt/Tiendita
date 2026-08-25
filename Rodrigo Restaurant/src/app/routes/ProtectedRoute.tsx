import { Navigate, useLocation } from "react-router-dom";
import { useSubscription } from "../../shared/store/auth.store";

type Props = {children : React.ReactNode};

export function ProtectedRoute({children}: Props) {
    const user = useSubscription((s) => s.user);
    const location = useLocation();
    if (!user) return <Navigate to = "/login" state={{from: location.pathname}} replace />;
    return <>{children}</>

}