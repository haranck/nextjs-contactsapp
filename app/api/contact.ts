import axios from "axios";
import { ContactType } from "../_types/contact";

const API_URL = "http://localhost:3001/contact";

export const getContactsByUserId = async (userId: string) => {
  const response = await axios.get<ContactType[]>(API_URL);
  return response.data.filter((contact) => contact.userId === userId);
};

export const createContact = async (contact: ContactType) => {
  const response = await axios.post(API_URL, contact);
  return response.data;
};

export const updateContact = async (id:string, contact:ContactType) => {
    const response = await axios.put(`${API_URL}/contacts/${id}`, contact)
    return response.data
}

export const deleteContact = async (id:string ) => {
    const response = await axios.delete(`${API_URL}/contacts/${id}`)
    return response.data
}