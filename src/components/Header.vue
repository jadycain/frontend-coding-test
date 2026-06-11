<script setup>
  import { useRouter } from "vue-router";

  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };
</script>

<template>
  <header class="border-b border-slate-200 bg-white">
    <div
      class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6"
    >
      <div>
        <h1 class="text-lg font-bold text-slate-900">帳號管理系統</h1>
        <p class="mt-2 text-sm text-slate-500">管理您的所有帳號</p>
      </div>

      <button
        class="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        @click="logout"
      >
        登出
      </button>
    </div>
  </header>
</template>
