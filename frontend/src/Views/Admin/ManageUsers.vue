<template>
  <div>
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-slate-800">Quản lý Người dùng</h1>
      <p class="mt-1 text-slate-500">
        Quản lý tài khoản độc giả và nhân viên trong hệ thống.
      </p>
    </div>

    <div class="border-b border-slate-200">
      <nav class="-mb-px flex space-x-6">
        <button
          @click="activeTab = 'users'"
          :class="[
            'py-4 px-1 border-b-2 font-medium text-sm',
            activeTab === 'users'
              ? 'border-indigo-500 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300',
          ]"
        >
          Độc giả
        </button>
        <button
          @click="activeTab = 'staff'"
          :class="[
            'py-4 px-1 border-b-2 font-medium text-sm',
            activeTab === 'staff'
              ? 'border-indigo-500 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300',
          ]"
        >
          Nhân viên & Admin
        </button>
      </nav>
    </div>

    <div class="mt-6">
      <div v-if="activeTab === 'users'">
        <div class="bg-white rounded-xl shadow-md overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left">
              <thead class="bg-slate-50">
                <tr class="border-b border-slate-200">
                  <th class="p-4 text-sm font-semibold text-slate-600">
                    Họ và Tên
                  </th>
                  <th class="p-4 text-sm font-semibold text-slate-600">
                    Điện thoại
                  </th>
                  <th class="p-4 text-sm font-semibold text-slate-600">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody class="text-slate-700">
                <tr
                  v-for="user in users"
                  :key="user._id"
                  class="border-b border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  <td class="p-4 font-medium">
                    {{ user.hoLot }} {{ user.ten }}
                  </td>
                  <td class="p-4">{{ user.dienThoai }}</td>
                  <td class="p-4">
                    <button
                      @click="deleteUser(user._id, `${user.hoLot} ${user.ten}`)"
                      class="p-1.5 text-red-500 rounded-full hover:bg-red-100 hover:text-red-700 transition"
                      title="Xóa"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'staff'">
        <div class="flex justify-end mb-4">
          <button
            @click="openStaffModal()"
            class="flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-lg shadow-indigo-300/30 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            <span>Thêm Admin mới</span>
          </button>
        </div>

        <div class="bg-white rounded-xl shadow-md overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left">
              <thead class="bg-slate-50">
                <tr class="border-b border-slate-200">
                  <th class="p-4 text-sm font-semibold text-slate-600">
                    Họ và Tên
                  </th>
                  <th class="p-4 text-sm font-semibold text-slate-600">
                    Chức vụ
                  </th>
                  <th class="p-4 text-sm font-semibold text-slate-600">
                    Điện thoại
                  </th>
                  <th class="p-4 text-sm font-semibold text-slate-600">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody class="text-slate-700">
                <tr
                  v-for="person in staff"
                  :key="person._id"
                  class="border-b border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  <td class="p-4 font-medium">{{ person.hoTenNV }}</td>
                  <td class="p-4">{{ person.chucVu }}</td>
                  <td class="p-4">{{ person.soDienThoai }}</td>
                  <td class="p-4 space-x-2 flex items-center">
                    <button
                      @click="openStaffModal(person)"
                      class="flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-lg shadow-indigo-300/30 transition-all duration-300 transform hover:-translate-y-0.5"
                      title="Sửa"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z"
                        />
                      </svg>
                    </button>
                    <button
                      v-if="person._id !== userStore.userId"
                      @click="deleteStaff(person._id, person.hoTenNV)"
                      class="p-1.5 text-red-500 rounded-full hover:bg-red-100 hover:text-red-700 transition"
                      title="Xóa"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Thêm/Sửa Admin -->
    <div
      v-if="showStaffModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-6"
    >
      <div
        class="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-3"
      >
        <!-- Sidebar trái -->
        <div
          class="bg-indigo-700 text-white p-8 flex flex-col justify-center items-center space-y-4"
        >
          <div class="text-5xl">👤</div>
          <h2 class="text-2xl font-bold">
            {{ editingStaff ? "Cập nhật Nhân viên" : "Thêm Admin mới" }}
          </h2>
          <p class="text-indigo-200 text-center">
            Nhập thông tin chi tiết bên phải để lưu tài khoản.
          </p>
        </div>

        <!-- Form phải -->
        <form
          @submit.prevent="saveStaff"
          class="col-span-2 p-8 space-y-6 flex flex-col justify-between"
        >
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1"
                >Họ tên</label
              >
              <input
                v-model="staffForm.hoTenNV"
                type="text"
                required
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1"
                >Chức vụ</label
              >
              <input
                v-model="staffForm.chucVu"
                type="text"
                required
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div v-if="!editingStaff">
              <label class="block text-sm font-medium text-slate-700 mb-1"
                >Email</label
              >
              <input
                v-model="staffForm.email"
                type="email"
                required
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div v-if="!editingStaff">
              <label class="block text-sm font-medium text-slate-700 mb-1"
                >Mật khẩu</label
              >
              <input
                v-model="staffForm.password"
                type="password"
                required
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1"
                >Địa chỉ</label
              >
              <input
                v-model="staffForm.diaChi"
                type="text"
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1"
                >Số điện thoại</label
              >
              <input
                v-model="staffForm.soDienThoai"
                type="text"
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div class="flex justify-end gap-4 pt-4">
            <button
              type="button"
              @click="showStaffModal = false"
              class="bg-slate-200 px-6 py-2.5 rounded-lg font-semibold text-slate-700 hover:bg-slate-300 transition"
            >
              Hủy
            </button>
            <button
              type="submit"
              class="px-6 py-2.5 rounded-lg font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Lưu
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import apiClient from "../../services/apiService";
import { useUserStore } from "../../stores/userStore";

const userStore = useUserStore();
// --- STATE MANAGEMENT ---
const activeTab = ref("users");
const users = ref([]);
const staff = ref([]);

const showStaffModal = ref(false);
const editingStaff = ref(null);
const staffForm = ref({
  hoTenNV: "",
  chucVu: "",
  email: "",
  password: "",
  diaChi: "",
  soDienThoai: "",
});

// --- DATA FETCHING ---
async function fetchData() {
  try {
    const [usersRes, staffRes] = await Promise.all([
      apiClient.get("/users"),
      apiClient.get("/staff"),
    ]);
    console.log("Kiểm tra userStore:", userStore);
    users.value = usersRes.data;
    staff.value = staffRes.data;
  } catch (error) {
    console.error("Lỗi khi tải dữ liệu người dùng:", error);
    alert("Không thể tải dữ liệu người dùng.");
  }
}

onMounted(fetchData);

// --- USER LOGIC ---
async function deleteUser(userId, userName) {
  if (
    !window.confirm(
      `Bạn có chắc muốn xóa độc giả "${userName}" không? Hành động này sẽ xóa cả tài khoản đăng nhập.`
    )
  )
    return;
  try {
    await apiClient.delete(`/users/${userId}`);
    await fetchData();
    alert("Xóa độc giả thành công!");
  } catch (error) {
    alert(error.response?.data?.message || "Xóa độc giả thất bại.");
  }
}

// --- STAFF/ADMIN LOGIC ---
function openStaffModal(person = null) {
  if (person) {
    editingStaff.value = person;
    staffForm.value = { ...person };
  } else {
    editingStaff.value = null;
    staffForm.value = {
      hoTenNV: "",
      chucVu: "",
      email: "",
      password: "",
      diaChi: "",
      soDienThoai: "",
    };
  }
  showStaffModal.value = true;
}

async function saveStaff() {
  try {
    if (editingStaff.value) {
      await apiClient.put(`/staff/${editingStaff.value._id}`, staffForm.value);
    } else {
      await apiClient.post("/staff/admin", staffForm.value);
    }
    showStaffModal.value = false;
    await fetchData();
    alert("Lưu thông tin nhân viên thành công!");
  } catch (error) {
    alert(error.response?.data?.message || "Lưu thông tin thất bại.");
  }
}

async function deleteStaff(staffId, staffName) {
  if (
    !window.confirm(
      `Bạn có chắc muốn xóa nhân viên "${staffName}" không? Hành động này sẽ xóa cả tài khoản admin.`
    )
  )
    return;
  try {
    await apiClient.delete(`/staff/${staffId}`);
    await fetchData();
    alert("Xóa nhân viên thành công!");
  } catch (error) {
    alert(error.response?.data?.message || "Xóa nhân viên thất bại.");
  }
}
</script>
