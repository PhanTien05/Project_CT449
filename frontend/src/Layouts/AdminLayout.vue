<template>
  <div class="min-h-screen bg-gray-100 font-sans flex flex-col">
    <!-- Fixed Header -->
    <header class="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div
        class="relative flex items-center justify-between px-6 py-4 max-w-7xl mx-auto"
      >
        <!-- Logo center -->
        <div class="absolute left-1/2 transform -translate-x-1/2 text-center">
          <router-link
            to="/admin"
            class="flex items-center gap-2 text-indigo-700 text-2xl font-extrabold"
          >
            <span>Library Admin</span>
          </router-link>
        </div>

        <div class="flex items-center gap-4 ml-auto">
          <span class="font-medium text-gray-800 whitespace-nowrap">{{
            userStore.username
          }}</span>
          <button
            @click="handleLogout"
            class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white font-bold rounded-lg shadow hover:from-red-600 hover:to-red-800 transition"
          >
            <span>Đăng xuất</span>
          </button>
        </div>
      </div>
    </header>

    <!-- Nội dung chính -->
    <main class="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1">
      <!-- Navigation Tabs -->
      <!-- Navigation Tabs -->
      <nav
        class="sticky top-20 z-40 flex gap-4 mb-6 justify-center bg-gray-100 py-3"
      >
        <router-link
          to="/admin/manage-content"
          class="px-4 py-2 rounded-md text-sm font-medium"
          active-class="bg-indigo-600 text-white"
          exact-active-class="bg-indigo-600 text-white"
        >
          📑 Quản lý Nội dung
        </router-link>
        <router-link
          to="/admin/manage-users"
          class="px-4 py-2 rounded-md text-sm font-medium"
          active-class="bg-indigo-600 text-white"
        >
          👥 Quản lý Người dùng
        </router-link>
        <router-link
          to="/admin/manage-borrow"
          class="px-4 py-2 rounded-md text-sm font-medium"
          active-class="bg-indigo-600 text-white"
        >
          📅 Quản lý Mượn/Trả
        </router-link>
      </nav>

      <!-- Component nội dung -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup>
import { useUserStore } from "../stores/userStore";

const userStore = useUserStore();

const handleLogout = () => {
  userStore.logout();
  window.location.href = "/auth/login";
};
</script>

<style scoped>
.router-link-active {
  transition: all 0.2s ease-in-out;
}
</style>
