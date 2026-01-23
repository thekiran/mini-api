import { getUserById } from "../repositories/user.repository";

export const getUserService  = (id: string | string[]) => {
    const data = getUserById(id as string);
    return data;
};
