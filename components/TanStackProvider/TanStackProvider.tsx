'use client'

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { useState } from "react"

interface TanstackProviderProps{
    children: React.ReactNode
} 

const TanstackProvider = ({children}: TanstackProviderProps) => {
    const [queryClient] = useState(new QueryClient())
   return <QueryClientProvider client={queryClient}>
       {children}
       <ReactQueryDevtools initialIsOpen={false}/>
    </QueryClientProvider>
}
app/notes/[id]/NoteDetails.client.tsx
export default TanstackProvider;