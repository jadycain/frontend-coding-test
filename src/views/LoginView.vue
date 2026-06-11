<script setup lang="ts">
  import { ref } from "vue";
  import { useRouter } from "vue-router";

  const email = ref("");
  const password = ref("");

  const router = useRouter();
  const isLoading = ref(false);

  const onSubmit = () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailPattern.test(email.value.trim()) && password.value.trim() !== "") {
      isLoading.value = true;
      setTimeout(() => {
        localStorage.setItem("token", "mock-access-token");
        isLoading.value = false;
        router.push("/accounts");
      }, 2000);
    }
  };
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-indigo-50 px-4">
    <div class="w-full max-w-md">
      <div class="rounded-2xl bg-white p-8 shadow-xl">
        <div class="mb-8 text-center">
          <h1 class="text-2xl font-bold text-slate-900">歡迎回來</h1>
          <p class="mt-2 text-sm text-slate-500">請登入您的帳號以繼續</p>
        </div>
        <form class="space-y-5" @submit.prevent="onSubmit">
          <div class="text-left">
            <label class="mb-2 block text-sm font-medium text-slate-700">
              電子郵件
            </label>
            <input
              v-model="email"
              type="email"
              required
              class="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              autocomplete="username"
              placeholder="your@email.com"
            />
          </div>
          <div class="text-left">
            <label class="mb-2 block text-sm font-medium text-slate-700">
              密碼
            </label>
            <input
              v-model="password"
              type="password"
              required
              class="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              autocomplete="current-password"
              placeholder="********"
            />
          </div>
          <div class="flex justify-between items-center">
            <div>
              <input id="remember" type="checkbox" class="peer sr-only" />
              <label
                for="remember"
                class="flex cursor-pointer items-center gap-2 text-sm text-slate-500"
              >
                記住我
              </label>
            </div>
            <div
              href="/forgot-password"
              class="text-indigo-600 hover:underline"
            >
              忘記密碼？
            </div>
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {{ isLoading ? "登入中..." : "登入" }}
          </button>

          <p
            class="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-4 text-center text-sm text-indigo-800"
          >
            提示：輸入任意電子郵件和密碼即可登入
          </p>
        </form>
      </div>

      <div class="mt-6 text-center text-sm text-slate-500">
        還沒有帳號？
        <a href="/register" class="text-indigo-600 hover:underline">立即註冊</a>
      </div>
    </div>
  </div>
</template>
