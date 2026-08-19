import { createBrowserRouter} from "react-router-dom";
import { LoginPage } from "../../features/login/pages/LoginPage";
import { VisorMesasPages } from "../../features/visorMesas/pages/VisorMesasPages";

export const router = 
    createBrowserRouter([
        {
            path:"/login",
            element:<LoginPage/>
        },
        {
            path: "/",
            element:<VisorMesasPages/>
        }
    ])
