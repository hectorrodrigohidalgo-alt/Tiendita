import { createBrowserRouter} from "react-router-dom";
import { LoginPage } from "../../features/login/pages/LoginPage";
import { VisorMesasPages } from "../../features/visorMesas/pages/VisorMesasPages";
import { PublicRoute } from "./PublicRoute";
import { ProtectedLayout } from "./ProtectedLayout";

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
            element:<ProtectedLayout/>,
            children:[
                {
                    index:true,
                    element: <VisorMesasPages/>
                },
            ]
        
        },
    ])
