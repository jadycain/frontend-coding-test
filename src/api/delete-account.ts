import api from "./client";

export const deleteAccount = async (id: string): Promise<void> => {
    await api.delete(`/delete-account/${id}`);
};
