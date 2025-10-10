import { getNoteById } from "@/lib/api";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import DetailsPageClient from "./DetailsPage.client";

interface DetailsProps{
    params: Promise<{id:string}>
}

const Details = async ({ params }: DetailsProps) => {
    const { id } = await params;
    
    
    const queryClient = new QueryClient();
    await queryClient.prefetchQuery({
        queryKey: ["note", id],
        queryFn: () => getNoteById(id),
    })
    console.log("noteId: ", id);
    
    return <HydrationBoundary state={dehydrate(queryClient)}>
    <DetailsPageClient />
    </HydrationBoundary>
}
export default Details;