"use server";
import { cookies } from "next/headers";
import { SessionUserType } from "../_types/user";

// set session cookie

export const setSession = async (user: SessionUserType) => {
  (await cookies()).set("session", JSON.stringify(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
};

//get session cookie

export const getSession = async (): Promise<SessionUserType | null> => {
  const session = (await cookies()).get("session");
  if (!session) return null;
  const user = JSON.parse(session.value) as SessionUserType;
  return user;
};

// delete session

export const deleteSession = async () => {
  const cookiestore = await cookies();
  cookiestore.delete("session");
};
