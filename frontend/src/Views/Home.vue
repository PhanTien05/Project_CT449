<template>
  <div class="bg-gray-50 font-sans antialiased">
    <!-- 🔎 Thanh tìm kiếm ngay dưới navbar -->
    <div class="bg-white shadow-md py-4 px-6">
      <div class="max-w-3xl mx-auto">
        <form
          @submit.prevent="handleSearch"
          class="flex items-center bg-gray-100 rounded-full p-2 shadow-inner"
        >
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Tìm kiếm sách, tác giả, thể loại..."
            class="w-full bg-transparent px-5 py-3 text-gray-800 placeholder-gray-500 focus:outline-none text-lg"
          />
          <button
            type="submit"
            class="bg-gray-800 text-white rounded-full p-3 hover:bg-gray-700 transition-all duration-300 flex items-center justify-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="black"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </form>
      </div>
    </div>

    <!-- Hero background -->
    <section
      class="relative h-[80vh] min-h-[600px] flex items-center justify-center text-white overflow-hidden"
    >
      <div
        class="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out transform hover:scale-105"
        :style="{
          backgroundImage: `url('https://media.istockphoto.com/id/1453081662/vi/anh/hi%E1%BB%87u-s%C3%A1ch-%E1%BB%9F-trung-t%C3%A2m-th%C3%A0nh-ph%E1%BB%91-lisbon.jpg?s=612x612&w=0&k=20&c=xffBzcr0zl1qLkp_PAU6I17ZXBxQjCrCHGrUOdaMbCw=')`,
        }"
      ></div>
      <div
        class="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"
      ></div>

      <div class="relative z-10 text-center p-4 max-w-4xl mx-auto">
        <h1
          class="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg animate-fade-in-down"
        >
          <span v-if="user.isLoggedIn" class="text-white"
            >Chào mừng {{ user.username }}</span
          >
          <span v-else class="text-white">Sách mở ra, tri thức bừng sáng</span>
        </h1>
        <p
          class="mt-6 text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto animate-fade-in-up delay-200"
        >
          Mỗi trang sách mở ra một cánh cửa, đưa ta đến những thế giới mà trí
          tưởng tượng chưa từng chạm tới
        </p>
      </div>
    </section>

    <section
      ref="featuredBooksSection"
      class="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20 bg-white shadow-lg rounded-xl -mt-16 relative z-20 transform transition-all duration-700 ease-out hover:-translate-y-2"
      :class="{
        'opacity-0 translate-y-10': !isFeaturedBooksSectionVisible,
        'opacity-100 translate-y-0': isFeaturedBooksSectionVisible,
      }"
    >
      <h2
        class="text-4xl font-extrabold text-gray-900 mb-12 text-center relative after:absolute after:w-20 after:h-1 after:bg-gray-800 after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:rounded-full"
      >
        Sách Nổi Bật <span class="text-gray-800">Trong Tuần</span>
      </h2>
      <div
        v-if="featuredBooks.length > 0"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
      >
        <BookCard
          v-for="book in featuredBooks"
          :key="book._id"
          :book="book"
          class="transition-transform duration-300 hover:scale-105 hover:shadow-xl rounded-lg overflow-hidden"
        />
      </div>
      <div v-else class="text-center text-gray-500 text-xl py-10">
        <p>Đang tải những cuốn sách nổi bật nhất...</p>
      </div>
      <div class="mt-16 text-center">
        <router-link
          to="/books"
          class="inline-flex items-center bg-gray-800 text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-gray-700 transition-all duration-300 shadow-xl transform hover:-translate-y-1 animate-bounce-subtle"
        >
          Xem Tất Cả Sách
          <svg
            class="ml-3 w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            ></path>
          </svg>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import apiClient from "../services/apiService";
import { useRouter } from "vue-router";
import BookCard from "../components/BookCard.vue";
import { useUserStore } from "../stores/userStore";

const featuredBooks = ref([]);
const user = useUserStore();
const searchQuery = ref("");
const router = useRouter();

const featuredBooksSection = ref(null);
const quoteSection = ref(null);

const isFeaturedBooksSectionVisible = ref(false);
const isQuoteSectionVisible = ref(false);

const fetchFeaturedBooks = async () => {
  try {
    const res = await apiClient.get("/books");
    featuredBooks.value = res.data.slice(0, 8);
  } catch (err) {
    console.error("Lỗi khi tải sách nổi bật:", err);
  }
};

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({ name: "BookList", query: { q: searchQuery.value.trim() } });
  }
};

onMounted(() => {
  fetchFeaturedBooks();

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target === featuredBooksSection.value) {
            isFeaturedBooksSectionVisible.value = true;
          } else if (entry.target === quoteSection.value) {
            isQuoteSectionVisible.value = true;
          }
          observerInstance.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  if (featuredBooksSection.value) observer.observe(featuredBooksSection.value);
  if (quoteSection.value) observer.observe(quoteSection.value);

  onUnmounted(() => observer.disconnect());
});
</script>

<style>
@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes bounceSubtle {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

.animate-fade-in-down {
  animation: fadeInDown 0.8s ease-out forwards;
}
.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
}
.animate-bounce-subtle {
  animation: bounceSubtle 1.5s infinite ease-in-out;
}
</style>
