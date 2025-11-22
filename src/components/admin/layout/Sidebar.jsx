import React, { useState } from "react";

const Sidebar = () => {
    const [activeMenu, setActiveMenu] = useState("dashboard");

    const menuItems = [
        { id: "dashboard", icon: "bi-speedometer2", label: "Tổng quan" },
        { id: "users", icon: "bi-people", label: "Người dùng" },
        { id: "orders", icon: "bi-bag", label: "Đơn hàng" },
        { id: "products", icon: "bi-box", label: "Sản phẩm" },
        { id: "settings", icon: "bi-gear", label: "Cài đặt" },
    ];

    return (
        <div
            className="bg-dark text-white d-flex flex-column"
            style={{ width: "250px", minHeight: "100vh" }}
        >
            {/* Logo */}
            <div className="p-3 border-bottom border-secondary">
                <h5 className="mb-0">Admin Panel</h5>
            </div>

            {/* Menu */}
            <nav className="flex-grow-1 p-2">
                {menuItems.map((item) => (
                    <a
                        key={item.id}
                        href="#"
                        className={`nav-link text-white d-flex align-items-center gap-2 p-3 rounded mb-1 ${
                            activeMenu === item.id ? "bg-primary" : ""
                        }`}
                        onClick={(e) => {
                            e.preventDefault();
                            setActiveMenu(item.id);
                        }}
                    >
                        <i className={`bi ${item.icon}`}></i>
                        <span>{item.label}</span>
                    </a>
                ))}
            </nav>

            {/* Logout */}
            <div className="p-3 border-top border-secondary">
                <a
                    href="#"
                    className="nav-link text-white d-flex align-items-center gap-2"
                >
                    <i className="bi bi-box-arrow-right"></i>
                    <span>Đăng xuất</span>
                </a>
            </div>
        </div>
    );
};

export default Sidebar;
