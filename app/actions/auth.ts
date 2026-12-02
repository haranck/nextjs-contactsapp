"use server";

import { redirect } from "next/navigation";
import axios from "axios";
import { UserType } from "../_types/user";
import { deleteSession, setSession } from "../_lib/session";

const API_URL = "http://localhost:3001/users";

export const loginAction = async (formdata: FormData) => {
  console.log("Form Data:", formdata.get("email"), formdata.get("password"));
  const email = formdata.get("email");
  const password = formdata.get("password");

  if (typeof email !== "string" || typeof password !== "string") {
    throw new Error("Invalid email or password");
  }

  let user: UserType | undefined;

  try {
    const response = await axios.get<UserType[]>(API_URL, {
      params: { email },
    });
    user = response.data.find((candidate) => candidate.password === password);
  } catch {
    throw new Error("Invalid email or password");
  }

  if (!user) {
    throw new Error("failed to login");
  }
  await setSession({
    name: user.name,
    email: user.email,
    id: user.id,
  });

  redirect("/contact");
};

export const logoutAction = async () => {
  await deleteSession();
  redirect("/login");
};
