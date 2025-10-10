import axios from "axios";
import type { CreateNoteProps, Note } from "../types/note";

interface NotesDataType {
  notes: Note[],
  totalPages: number,
}

axios.defaults.baseURL = "https://notehub-public.goit.study/api";
axios.defaults.headers.common.Accept = 'application/json';
axios.defaults.headers.common.Authorization = `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`;
// axios.defaults.headers.common.Authorization = `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InF3ZXJ0eUBnbWFpbC5jb20iLCJpYXQiOjE3NjAwODMwMTR9.BFtFeRWjpsLhv5scx2O2ZNZjwPd2fHDGD5r-WLKpPEo`;



export const fetchNotes = async (title?: string, page?: number): Promise<NotesDataType> => { 
 
const options = {
    params: {
        ...(title !== "" && { search: title }),
        ...(page && {page: page}),
        perPage: 10,
    }
};

    const response = await axios.get<NotesDataType>("notes", options);

  return response.data;


};






export const createNote =async (newNote: CreateNoteProps):Promise<Note> => {
    const response = await axios.post<Note>('/notes', newNote);
    return response.data;
 };


export const deleteNote =async (noteID: string):Promise<Note> => { 
  const response = await axios.delete<Note>(`/notes/${noteID}`);
  console.log("response delete: ", response);
  
   return response.data;
};


export const getNoteById =async (noteID: string):Promise<Note> => { 
    const response = await axios.get<Note>(`/notes/${noteID}`);
   return response.data;
  };