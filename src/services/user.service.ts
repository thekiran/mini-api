import { getUserById } from "../repositories/user.repository";

export const getUserService  = () => {
    const data = getUserById();
    return data;
};
