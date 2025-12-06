<template>
  <div
    class="fixed top-0 left-0 w-screen h-screen bg-center bg-no-repeat bg-[length:80%] flex items-center justify-center"
    style="
      background-image: url('https://media.istockphoto.com/id/1453081662/vi/anh/hi%E1%BB%87u-s%C3%A1ch-%E1%BB%9F-trung-t%C3%A2m-th%C3%A0nh-ph%E1%BB%91-lisbon.jpg?s=612x612&w=0&k=20&c=xffBzcr0zl1qLkp_PAU6I17ZXBxQjCrCHGrUOdaMbCw=');
    "
  >
    <div
      class="bg-black bg-opacity-80 backdrop-blur-md p-10 rounded-2xl shadow-2xl w-full max-w-md text-white"
    >
      <h2 class="text-3xl font-bold text-center mb-8 tracking-wide">
        Đăng nhập tài khoản
      </h2>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <!-- Email -->
        <div class="relative">
          <span class="absolute inset-y-0 left-0 flex items-center pl-3">
            <svg
              class="h-5 w-5 text-gray-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M2 4a2 2 0 012-2h12a2 2 0 012 2v1l-8 5-8-5V4z" />
              <path d="M2 8l8 5 8-5v6a2 2 0 01-2 2H4a2 2 0 01-2-2V8z" />
            </svg>
          </span>
          <input
            v-model="email"
            type="email"
            placeholder="Email"
            class="w-full pl-10 pr-4 py-3 rounded border border-gray-600 bg-transparent text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <!-- Password -->
        <div class="relative">
          <span class="absolute inset-y-0 left-0 flex items-center pl-3">
            <svg
              class="h-5 w-5 text-gray-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fill-rule="evenodd"
                d="M5 8a3 3 0 016 0v1h1a2 2 0 012 2v5a2 2 0 01-2 2H4a2 2 0 01-2-2v-5a2 2 0 012-2h1V8zM7 8a1 1 0 112 0v1H7V8z"
                clip-rule="evenodd"
              />
            </svg>
          </span>
          <input
            v-model="password"
            type="password"
            placeholder="Mật khẩu"
            class="w-full pl-10 pr-4 py-3 rounded border border-gray-600 bg-transparent text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <!-- Remember Me -->
        <div class="flex items-center text-sm">
          <input type="checkbox" v-model="rememberMe" class="mr-2" />
          <label>Remember me</label>
        </div>

        <!-- Button -->
        <button
          type="submit"
          class="w-full py-3 !bg-blue-600 hover:!bg-blue-700 !text-white rounded font-semibold transition"
        >
          Đăng nhập
        </button>

        <!-- Error -->
        <p v-if="error" class="text-red-400 text-center text-sm">{{ error }}</p>

        <!-- Register -->
        <p class="text-center text-sm text-gray-300 mt-6">
          Chưa có tài khoản?
          <router-link
            to="/auth/register"
            class="text-blue-400 hover:underline"
          >
            Đăng ký ngay
          </router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import apiClient from "../services/apiService";
import { useUserStore } from "../stores/userStore";

const email = ref("");
const password = ref("");
const rememberMe = ref(false);
const error = ref("");
const userStore = useUserStore();

const handleLogin = async () => {
  error.value = "";
  try {
    const res = await apiClient.post("/account/login", {
      email: email.value,
      password: password.value,
    });

    if (res.data.role === "user") {
      userStore.login(res.data);
      window.location.href = "/";
    } else {
      error.value = "Tài khoản không hợp lệ.";
    }
  } catch (err) {
    error.value = err.response?.data?.message || "Đăng nhập thất bại.";
  }
};
</script>
