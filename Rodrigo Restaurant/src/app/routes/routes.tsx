import { createBrowserRouter} from "react-router-dom";
import { LoginPage } from "../../features/login/pages/LoginPage";
import { VisorMesasPages } from "../../features/visorMesas/pages/VisorMesasPages";
import { PublicRoute } from "./PublicRoute";

export const router = 
    createBrowserRouter([
        {
            path:"/login",
            
            element:(
            <PublicRoute>
            <LoginPage/>
            </PublicRoute>
            )
            
        },
        {
            path: "/",
            element:<VisorMesasPages/>
        }
    ])
