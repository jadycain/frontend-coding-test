import api from "./client";
import type { Account } from "../types/account";

export type GetAccountsParams = {
    name?: string;
    email?: string;
};

export const getAccounts = async (
    params: GetAccountsParams = {},
): Promise<Account[]> => {
    const response = await api.get<Account[]>("/accounts", { params });

    return response.data;
};
