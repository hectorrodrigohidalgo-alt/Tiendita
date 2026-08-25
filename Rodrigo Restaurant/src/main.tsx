import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import './index.css'
import { queryClient } from './lib/query-client.ts'
import { RouterProvider } from 'react-router-dom'
import { router } from './app/routes/routes.tsx'
import { useSubscription } from './shared/store/auth.store.ts'

useSubscription.getState().init().catch((e)=>console.error("auth error",e)).finally(()=>{

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router}/>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </StrictMode>,
  )
})
