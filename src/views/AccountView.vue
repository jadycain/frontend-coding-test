<script setup lang="ts">
  import Header from "../components/Header.vue";
  import { computed, onMounted, ref } from "vue";
  import { getAccounts } from "../api/get-accounts.ts";
  import AccountModal from "../components/AccountModal.vue";
  import type { Account, AccountForm } from "../types/account";
  import { createAccount } from "../api/create-account.ts";
  import { updateAccount } from "../api/update-account.ts";
  import { deleteAccount } from "../api/delete-account.ts";
  import { Icon } from "@iconify/vue";

  const keyword = ref("");
  const isModalOpen = ref(false);
  const modalType = ref<"edit" | "create">("create");
  const accounts = ref<Account[]>([]);
  const filteredAccounts = ref<Account[]>([]);
  const editingAccount = ref<Account | null>(null);
  const deletingAccount = ref<Account | null>(null);
  const errorMessage = ref("");
  const accountStats = computed(() => [
    {
      label: "總帳號數",
      value: accounts.value.length,
    },
    {
      label: "啟用中",
      value: accounts.value.filter((account) => account.status === "ON").length,
    },
    {
      label: "已停用",
      value: accounts.value.filter((account) => account.status === "OFF")
        .length,
    },
  ]);

  const roleLabels: Record<Account["roleLevel"], string> = {
    ADMIN: "管理員",
    EDITOR: "編輯",
    USER: "用戶",
    CLIENT: "客戶",
  };

  const formatDate = (date?: string) => date?.slice(0, 10) ?? "-";

  const search = () => {
    console.log("Searching for:", keyword.value);

    const searchKeyword = keyword.value.trim().toLocaleLowerCase();

    const filtered = accounts.value.filter((account) => {
      return (
        account.name.toLocaleLowerCase().includes(searchKeyword) ||
        account.email.toLocaleLowerCase().includes(searchKeyword) ||
        account.roleLevel.toLocaleLowerCase().includes(searchKeyword)
      );
    });

    filteredAccounts.value = filtered;
  };

  const onCreateUser = () => {
    modalType.value = "create";
    editingAccount.value = null;
    isModalOpen.value = true;
  };

  const onEditUser = (account: Account) => {
    modalType.value = "edit";
    isModalOpen.value = true;
    editingAccount.value = account;
  };

  const onDeleteAccount = async (account: Account) => {
    deletingAccount.value = account;
    let isSure = confirm(
      `確定要刪除帳號「${deletingAccount.value?.name}」嗎？`,
    );
    if (isSure) {
      try {
        await deleteAccount(deletingAccount.value.id);
        accounts.value = accounts.value.filter(
          (acc) => acc.id !== deletingAccount.value?.id,
        );
        filteredAccounts.value = filteredAccounts.value.filter(
          (acc) => acc.id !== deletingAccount.value?.id,
        );
        deletingAccount.value = null;
      } catch (error) {
        errorMessage.value =
          error instanceof Error ? error.message : "刪除帳號失敗";
      }
    }
  };

  const closeModal = () => {
    isModalOpen.value = false;
  };

  const submitAccount = async (formData: AccountForm) => {
    if (modalType.value === "create") {
      try {
        const newAccount = await createAccount(formData);
        accounts.value = [newAccount, ...accounts.value];
        filteredAccounts.value = [newAccount, ...filteredAccounts.value];
        isModalOpen.value = false;
      } catch (error) {
        errorMessage.value =
          error instanceof Error ? error.message : "新增帳號失敗";
      }
    } else {
      if (!editingAccount.value) return;
      try {
        const updatedAccount = await updateAccount(
          editingAccount.value.id,
          formData,
        );

        editingAccount.value = null;
        accounts.value = accounts.value.map((account) =>
          account.id === updatedAccount.id ? updatedAccount : account,
        );
        filteredAccounts.value = [...accounts.value];
        isModalOpen.value = false;
        editingAccount.value = null;
      } catch (error) {
        errorMessage.value =
          error instanceof Error ? error.message : "更新帳號失敗";
      }
    }
  };

  onMounted(async () => {
    const accountsData = await getAccounts();
    accounts.value = accountsData;
    filteredAccounts.value = accountsData;
    console.log("Fetched accounts:", accountsData);
  });
</script>

<template>
  <div class="min-h-screen bg-slate-50">
    <Header />
    <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <section class="6">
        <div
          class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <input
            v-model="keyword"
            @input="search"
            class="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 sm:max-w-sm"
            placeholder="搜尋帳號（姓名、郵件、角色）..."
          />
          <button
            class="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 sm:w-auto"
            @click="onCreateUser"
          >
            新增使用者
          </button>
        </div>
      </section>
      <div class="mt-6 grid gap-4 sm:grid-cols-3">
        <div
          v-for="stat in accountStats"
          :key="stat.label"
          class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <span class="text-md text-slate-500">
            {{ stat.label }}
          </span>
          <p class="mt-3 text-md text-slate-900">
            {{ stat.value }}
          </p>
        </div>
      </div>

      <p
        v-if="errorMessage"
        class="rounded-xl border border-red-200 bg-red-50 px-4 py-6 text-center text-sm text-red-700"
      >
        {{ errorMessage }}
      </p>

      <div
        v-if="filteredAccounts.length"
        class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <article
          v-for="account in filteredAccounts"
          :key="account.id"
          class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div class="flex items-start gap-3">
            <div
              class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white"
            >
              <Icon icon="mdi:account-outline" class="h-6 w-6" />
            </div>

            <div class="min-w-0">
              <h2 class="truncate text-base font-medium text-slate-800">
                {{ account.name }}
              </h2>
              <span
                class="mt-1 inline-flex rounded-full px-2.5 py-1 text-sm font-medium text-white"
                :class="
                  account.status === 'ON' ? 'bg-emerald-500' : 'bg-slate-400'
                "
              >
                {{ account.status === "ON" ? "啟用" : "停用" }}
              </span>
            </div>
          </div>

          <div class="mt-5 space-y-3 text-sm text-slate-600">
            <div class="flex items-center gap-2">
              <Icon icon="mdi:email-outline" class="h-4 w-4 shrink-0" />
              <span class="truncate">{{ account.email }}</span>
            </div>

            <div class="flex items-center gap-2">
              <Icon icon="mdi:account-outline" class="h-4 w-4 shrink-0" />
              <span>{{ roleLabels[account.roleLevel] }}</span>
            </div>

            <div class="flex items-center gap-2">
              <Icon
                icon="mdi:calendar-blank-outline"
                class="h-4 w-4 shrink-0"
              />
              <span>{{ formatDate(account.createdAt) }}</span>
            </div>
          </div>

          <div
            class="mt-5 grid grid-cols-2 gap-2 border-t border-slate-200 pt-4"
          >
            <button
              type="button"
              class="flex items-center justify-center gap-2 rounded-lg bg-indigo-50 px-3 py-2.5 text-sm font-medium text-indigo-600 transition hover:bg-indigo-100"
              @click="onEditUser(account)"
            >
              <Icon icon="mdi:pencil-outline" class="h-4 w-4" />
              編輯
            </button>
            <button
              type="button"
              @click="onDeleteAccount(account)"
              :disabled="deletingAccount !== null"
              class="flex items-center justify-center gap-2 rounded-lg bg-rose-50 px-3 py-2.5 text-sm font-medium text-rose-600 transition hover:bg-rose-100"
            >
              <Icon icon="mdi:trash-can-outline" class="h-4 w-4" />
              刪除
            </button>
          </div>
        </article>
      </div>

      <div
        v-else
        class="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center"
      >
        <p class="font-medium text-slate-700">找不到符合條件的帳號</p>
        <p class="mt-1 text-sm text-slate-500">請嘗試使用其他搜尋關鍵字</p>
      </div>
    </main>
    <AccountModal
      :open="isModalOpen"
      :type="modalType"
      :account="editingAccount"
      @close="closeModal"
      @submit="submitAccount"
    />
  </div>
</template>
