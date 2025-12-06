import { createRouter, createWebHistory } from "vue-router";

// import các view
import Home from "../src/Views/Home.vue";
import NotFound from "../src/Views/NotFound.vue";
import Register from "../src/Views/Register.vue";
import Login from "../src/Views/Login.vue";
import BookList from "../src/Views/BookList.vue";
import BookDetail from "../src/Views/BookDetail.vue";
import BorrowedBooks from "../src/Views/BorrowedBooks.vue";

import ManageContent from "../src/Views/Admin/ManageContent.vue";
import ManageUsers from "../src/Views/Admin/ManageUsers.vue";
import ManageBorrow from "../src/Views/Admin/ManageBorrow.vue";

import MainLayout from "../src/Layouts/MainLayout.vue";
import AuthLayout from "../src/Layouts/AuthLayout.vue";
import AdminLayout from "../src/Layouts/AdminLayout.vue";

import AdminLogin from "../src/Views/Admin/AdminLogin.vue";

const routes = [
    {
        path: "/",
        component: MainLayout,
        children: [
            { path: "", component: Home, name: "Home" },
            { path: "books", component: BookList, name: "BookList" },
            {
                path: "books/masach/:maSach",
                component: BookDetail,
                name: "BookDetail",
                meta: { requiresAuth: true },
            },
            {
                path: "borrowed",
                component: BorrowedBooks,
                name: "BorrowedBooks",
                meta: { requiresAuth: true },
            },
            {
                path: "borrow-history",
                component: () => import("../src/Views/BorrowHistory.vue"),
                name: "BorrowHistory",
                meta: { requiresAuth: true },
            },
        ],
    },

    // Login KHÔNG dùng layout
    {
        path: "/auth/login",
        component: Login,
        name: "Login",
    },

    // Register vẫn dùng layout nếu muốn
    {
        path: "/auth",
        component: AuthLayout,
        children: [
            { path: "register", component: Register, name: "Register" },
        ],
    },

    {
        path: "/admin",
        component: AdminLayout,
        meta: { requiresAuth: true, requiresAdmin: true },
        children: [
            // 👉 Đổi mặc định về /admin/manage-content thay vì dashboard
            { path: "", redirect: "/admin/manage-content" },
            { path: "manage-content", name: "AdminManageContent", component: ManageContent },
            { path: "manage-users", name: "AdminManageUsers", component: ManageUsers },
            { path: "manage-borrow", name: "AdminManageBorrow", component: ManageBorrow },
        ],
    },

    {
        path: "/admin/login",
        component: AdminLogin,
        name: "AdminLogin",
    },

    {
        path: "/:catchAll(.*)",
        component: NotFound,
        name: "NotFound",
    },
];

const router = createRouter({
    history: createWebHistory(),
    scrollBehavior() {
        return { top: 0 };
    },
    routes,
});

// middleware check đăng nhập và quyền
router.beforeEach((to, from, next) => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (to.meta.requiresAuth && !token) {
        return next({ name: "Login" });
    }

    if (to.meta.requiresAdmin && role !== "admin") {
        alert("Bạn không có quyền truy cập vào trang này!");
        return next({ name: "Home" });
    }

    next();
});

export default router;
