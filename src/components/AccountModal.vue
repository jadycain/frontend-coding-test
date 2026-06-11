<script setup lang="ts">
  import { ref, watch } from "vue";
  import type { Account, AccountForm } from "../types/account";

  const props = defineProps<{
    open: boolean;
    type: "edit" | "create";
    account: Account | null;
  }>();

  const form = ref<AccountForm>({
    name: "",
    email: "",
    roleLevel: "USER",
    status: "ON",
  });

  const emits = defineEmits<{
    submit: [formData: AccountForm];
    close: [];
  }>();

  const onClose = () => {
    console.log("Modal closed");
    emits("close");
  };

  const onSubmit = () => {
    emits("submit", form.value);
  };

  watch(
    () => [props.open, props.account] as const,
    ([open, account]) => {
      if (open && props.type === "edit" && account) {
        form.value = {
          name: account.name,
          email: account.email,
          roleLevel: account.roleLevel,
          status: account.status,
        };
      } else {
        form.value = {
          name: "",
          email: "",
          roleLevel: "USER",
          status: "ON",
        };
      }
    },
  );
</script>

<template>
  <div
    v-if="props.open"
    @click.self="onClose"
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
  >
    <form
      class="w-full max-w-lg rounded-2xl bg-white shadow-2xl"
      @submit.prevent="onSubmit"
    >
      <div class="flex flex-col">
        <div class="text-left border-b border-slate-200 p-6">
          <h2 class="text-xl font-bold text-slate-900">
            {{ props.type === "edit" ? "編輯帳號" : "新增帳號" }}
          </h2>
        </div>
        <div class="p-6 space-y-5">
          <div class="text-left">
            <label class="mb-2 block text-sm font-medium text-slate-700">
              姓名
            </label>
            <input
              v-model="form.name"
              class="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              placeholder="請輸入姓名"
            />
          </div>
          <div class="text-left">
            <label class="mb-2 block text-sm font-medium text-slate-700">
              電子郵件
            </label>
            <input
              v-model="form.email"
              class="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              placeholder="email@example.com"
            />
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-slate-700">
              角色
            </label>
            <select
              v-model="form.roleLevel"
              class="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            >
              <option value="ADMIN">管理員</option>
              <option value="EDITOR">編輯</option>
              <option value="USER">用戶</option>
              <option value="CLIENT">客戶</option>
            </select>
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-slate-700">
              狀態
            </label>
            <select
              v-model="form.status"
              class="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            >
              <option value="ON">啟用</option>
              <option value="OFF">停用</option>
            </select>
          </div>

          <div class="mt-6 grid grid-cols-2 gap-3">
            <button
              class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
              @click="onClose"
              type="button"
            >
              取消
            </button>
            <button
              class="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
            >
              {{ props.type === "edit" ? "儲存變更" : "新增帳號" }}
            </button>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>
