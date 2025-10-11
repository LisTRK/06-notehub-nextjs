"use client"

import { getNoteById } from "@/lib/api"
import { useQuery } from "@tanstack/react-query"
import { useParams } from "next/navigation"
import css from "./DetailsPageClient.module.css"
import Link from "next/link"


const NoteDetailsClient = () => {

    
    const { id } = useParams<{ id: string }>()
    
    const { data, isLoading, error } = useQuery({
        queryKey: ["note", id],
        queryFn: () => getNoteById(id),
        refetchOnMount: false,
    })
  console.log("data->: ", data);
  if (isLoading) return <p>Loading, please wait...</p>

  if(error || !data) return <p>Could not fetch the list of notes. {error?.message}</p>
  
  
    
  return <>
    {data && <div className={css.container}>
      
    <Link href="/notes" className={css.button}>← Back to Notes</Link>
     
	<div className={css.item}>
	  <div className={css.header}>
	    <h2>{data.title}</h2>
	  </div>
            <p className={css.content}>{data.content }</p>
	  <p className={css.date}>Created date: {data.createdAt}</p>
	</div>
  </div>}
  </>
}

export default NoteDetailsClient;