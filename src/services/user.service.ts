import { getUserById } from "../repositories/user.repository";

export const getUserService  = (id : string) => {
    const data = getUserById(id);
    return data;
};
