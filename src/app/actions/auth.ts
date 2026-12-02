"use server";

import axios from "axios";
import { redirect } from "next/navigation";
import { UserType } from "../_types/user";
import { deleteSession, setSession } from "../_lib/session";

const API_URL = "http://localhost:3001";

export const loginAction = async (formData: FormData) => {
  try {
    const params = new URLSearchParams({
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    });
    const response = await axios.get(`${API_URL}/users?${params}`);

    const user: UserType = response.data[0];

    if (!user) throw new Error("Invalid Credentials");
    await setSession({ name: user.name, email: user.email, id: user.id });
  } catch (error) {
    throw new Error("Failed to login");
  }
  redirect("/contact");
};

export const registerAction = async (formData: FormData) => {
  try {
    const createResponse = await axios.post(`${API_URL}/users`, {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    });

    const user: UserType = createResponse.data;

    await setSession({ name: user.name, email: user.email, id: user.id });
  } catch (error) {
    throw new Error("Failed to register");
  }
  redirect("/contact");
};

export const logoutAction = async () => {
  await deleteSession();
  redirect("/login");
};
