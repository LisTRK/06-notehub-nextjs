
import { fetchNotes } from '@/lib/api';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import NotesClient from './Notes.client';



const NotesPage = async () => {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes"],
    queryFn: () => fetchNotes(),
  });
  // console.log("NotesPage: ", notes);
  
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient/>
    </HydrationBoundary >
    
  )
}

  export default NotesPage;

