export type RoleLevel = "ADMIN" | "EDITOR" | "USER" | "CLIENT";
export type AccountStatus = "ON" | "OFF";

export type AccountForm = {
    name: string;
    email: string;
    roleLevel: RoleLevel;
    status: AccountStatus;
};


export type Account = AccountForm & {
    id: string;
    createdAt?: string;
};
