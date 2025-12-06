<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-200 via-blue-100 to-indigo-50"
  >
    <div
      class="bg-white shadow-2xl rounded-2xl flex overflow-hidden w-3/4 max-w-4xl"
    >
      <!-- Left: Banner -->
      <div
        class="w-1/2 bg-gradient-to-br from-indigo-600 to-blue-500 text-white flex flex-col items-center justify-center p-10"
      >
        <h1 class="text-4xl font-bold mb-4">Hệ thống Quản trị</h1>
        <p class="text-lg text-indigo-100">
          Dành riêng cho quản trị viên thư viện
        </p>
      </div>

      <!-- Right: Form -->
      <div class="w-1/2 p-10">
        <h2 class="text-3xl font-extrabold text-gray-900 mb-6 text-center">
          Đăng nhập Quản trị viên
        </h2>

        <form @submit.prevent="handleLogin" class="space-y-6">
          <div>
            <label
              for="email"
              class="block text-sm font-semibold text-gray-700 mb-2"
            >
              Email Admin
            </label>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="admin@example.com"
              class="w-full border border-gray-300 rounded-xl px-5 py-3 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              required
            />
          </div>

          <div>
            <label
              for="password"
              class="block text-sm font-semibold text-gray-700 mb-2"
            >
              Mật khẩu
            </label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="Mật khẩu admin"
              class="w-full border border-gray-300 rounded-xl px-5 py-3 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            :disabled="!email || !password"
            class="w-full font-bold py-3 rounded-xl shadow-md transition bg-indigo-600 text-white hover:bg-indigo-500 focus:ring-4 focus:ring-indigo-300 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            Đăng nhập Admin
          </button>

          <p v-if="error" class="text-red-600 text-center font-medium mt-4">
            {{ error }}
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router"; // ✅ Import router
import apiClient from "../../services/apiService";
import { useUserStore } from "../../stores/userStore";

const userStore = useUserStore();
const router = useRouter(); // ✅ Khởi tạo router

const email = ref("");
const password = ref("");
const error = ref("");

const handleLogin = async () => {
  error.value = "";
  try {
    const res = await apiClient.post("/account/login", {
      email: email.value,
      password: password.value,
    });

    if (res.data.role !== "admin") {
      error.value = "Tài khoản này không có quyền admin!";
      return;
    }

    userStore.login(res.data);
    router.push("/admin/manage-content"); // ✅ Điều hướng đúng route có tồn tại
  } catch (err) {
    if (
      err.response &&
      (err.response.status === 401 || err.response.status === 404)
    ) {
      error.value =
        err.response.data.message || "Email hoặc mật khẩu không chính xác.";
    } else {
      error.value = "Đã có lỗi xảy ra. Vui lòng thử lại sau.";
    }
  }
};
</script>
