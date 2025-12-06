<template>
  <div class="max-w-5xl mx-auto p-6">
    <h2 class="text-2xl font-bold mb-6">📚 Lịch sử mượn sách</h2>

    <div v-if="history.length === 0" class="text-gray-500">
      Bạn chưa có lịch sử mượn sách.
    </div>

    <div
      v-for="h in history"
      :key="h._id"
      class="bg-white p-4 mb-3 rounded-lg shadow flex gap-4"
    >
      <img
        :src="h.bookId?.hinhAnh || defaultImg"
        class="w-16 h-20 object-cover rounded"
      />
      <div>
        <p class="font-semibold">{{ h.bookId?.tenSach || "Không rõ" }}</p>
        <p class="text-sm text-gray-500">
          Ngày mượn: {{ formatDate(h.ngayMuon || h.createdAt) }}
        </p>
        <p v-if="h.ngayTra" class="text-sm text-gray-500">
          Hạn trả: {{ formatDate(h.ngayTra) }}
        </p>
        <p v-if="h.ngayThucTra" class="text-sm text-gray-500">
          Ngày trả thực tế: {{ formatDate(h.ngayThucTra) }}
        </p>
        <p class="text-sm">
          Trạng thái:
          <span
            :class="h.status === 'Đã trả' ? 'text-green-600' : 'text-blue-600'"
          >
            {{ h.status }}
          </span>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import apiClient from "../services/apiService";
import { useUserStore } from "../stores/userStore";

const userStore = useUserStore();
const history = ref([]);
const defaultImg = "https://via.placeholder.com/80x100?text=No+Image";

function formatDate(dateStr) {
  if (!dateStr) return "N/A";
  return new Date(dateStr).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

onMounted(async () => {
  try {
    const res = await apiClient.get(`/borrows/me/${userStore.userId}`, {
      headers: { Authorization: `Bearer ${userStore.token}` },
    });
    history.value = res.data;
  } catch (err) {
    console.error("Lỗi khi lấy lịch sử:", err);
  }
});
</script>
