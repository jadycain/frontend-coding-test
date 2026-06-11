import api from "./client";
import type { Account, AccountForm } from "../types/account";

export const createAccount = async (formData: AccountForm): Promise<Account> => {
    const response = await api.post<Account>("/create-account", formData);

    return response.data;
};
