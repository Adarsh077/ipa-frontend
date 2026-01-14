import axios from "./axios";
import type { IAuthRegister } from "@/interfaces/auth.interfaces";

export const register = async (
  data: IAuthRegister
): Promise<{ token: string | null }> => {
  try {
    const response = await axios.post("/auth/register", {
      name: data.name,
      email: data.email,
      password: data.password,
    });

    if (response.data?.token) {
      return { token: response.data?.token };
    }
  } catch (error) {
    console.log(error);
  }

  return { token: null };
};
