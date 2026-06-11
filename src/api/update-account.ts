import api from "./client";
import type { Account, AccountForm } from "../types/account";

export const updateAccount = async (
    id: string,
    formData: AccountForm,
): Promise<Account> => {
    const response = await api.patch<Account>(`/update-account/${id}`, formData);

    return response.data;
};
