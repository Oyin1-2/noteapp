import { useState } from "react";
import { getNotes } from "../services/apiNote";
import { NotesContext } from "./NotesContext";
export function NoteProvider({ children }){
    const [Notes, setNotes] = useState(null);
    
    async function getUserNotes() {
        try {
            const success = await getNotes();
            if (success) {
                setNotes(success);
                return success;
            }
        } catch (error) {
            console.error('Error fetching notes:', error);
        }
    }


    return <NotesContext.Provider value={{ Notes, getUserNotes }}>{children}</NotesContext.Provider>
}