import { cookies } from "next/headers";
import { UserType } from "../_types/user";

export const setSession = async (user: UserType) => {
  (await cookies()).set("session", JSON.stringify(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
};

export const getSession = async (): Promise<UserType | null> => {
  const session = (await cookies()).get("session")?.value;
  if (!session) return null;
  try {
    const user = JSON.parse(session) as UserType;
    return user?.id && user?.email && user?.name ? user : null;
  } catch {
    return null;
  }
};

export const deleteSession = async () => {
  const cookieStore = await cookies();
  cookieStore.delete("session");
};
