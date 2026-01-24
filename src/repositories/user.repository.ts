export const getUserById = (id: string | string[]) => {
    return { status: "ok", id }; 
};

export const getUsers = () => {
  return [
    { id: "1", name: "Ada" },
    { id: "2", name: "Ali" },
  ];
};