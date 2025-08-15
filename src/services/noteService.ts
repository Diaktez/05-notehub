import axios from "axios";
import type { Note } from "../types/note";

axios.defaults.baseURL = "https://notehub-public.goit.study/api";

const TOKEN = import.meta.env.VITE_NOTEHUB_TOKEN as string;

export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
  totalItems: number;
}

// GET
export const fetchNotes = async (
  params: FetchNotesParams = {}
): Promise<FetchNotesResponse> => {
  const { page = 1, perPage = 12, search = "" } = params;
  const res = await axios.get<FetchNotesResponse>("/notes", {
    params: { page, perPage, search },
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
  return res.data;
};

// Post
export const createNote = async (
  noteData: Pick<Note, "title" | "content" | "tag">
): Promise<Note> => {
  const res = await axios.post<Note>("/notes", noteData, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
  return res.data;
};

// DEL
export const deleteNote = async (noteId: string): Promise<Note> => {
  const res = await axios.delete<Note>(`/notes/${noteId}`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
  return res.data;
};

// patch
export const updateNote = async (
  noteId: string,
  noteData: Pick<Note, "title" | "content" | "tag">
): Promise<Note> => {
  const res = await axios.patch<Note>(`/notes/${noteId}`, noteData, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
  return res.data;
};
