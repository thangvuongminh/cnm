import React, { useState } from "react";

const UserLayout = () => {
    const [users, setUsers] = useState([
        {
            id: 1,
            name: "Nguyễn Văn A",
            email: "nguyenvana@email.com",
            phone: "0901234567",
            role: "Admin",
            status: "active",
        },
        {
            id: 2,
            name: "Trần Thị B",
            email: "tranthib@email.com",
            phone: "0902345678",
            role: "User",
            status: "active",
        },
        {
            id: 3,
            name: "Lê Văn C",
            email: "levanc@email.com",
            phone: "0903456789",
            role: "User",
            status: "inactive",
        },
        {
            id: 4,
            name: "Phạm Thị D",
            email: "phamthid@email.com",
            phone: "0904567890",
            role: "Manager",
            status: "active",
        },
        {
            id: 5,
            name: "Hoàng Văn E",
            email: "hoangvane@email.com",
            phone: "0905678901",
            role: "User",
            status: "active",
        },
    ]);

    const stats = [
        {
            label: "Tổng người dùng",
            value: users.length,
            icon: "bi-people",
            color: "primary",
        },
        {
            label: "Hoạt động",
            value: users.filter((u) => u.status === "active").length,
            icon: "bi-person-check",
            color: "success",
        },
        {
            label: "Tạm khóa",
            value: users.filter((u) => u.status === "inactive").length,
            icon: "bi-person-x",
            color: "danger",
        },
    ];

    const getRoleBadge = (role) => {
        const colors = {
            Admin: "danger",
            Manager: "warning",
            User: "primary",
        };
        return colors[role] || "secondary";
    };

    return (
        <div className="p-4">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="mb-0">Quản lý người dùng</h4>
                <a className="btn btn-primary w-auto" href="add">
                    <i className="bi bi-person-plus me-2"></i>
                    Thêm người dùng
                </a>
            </div>

            {/* Stats Cards */}
            <div className="row g-3 mb-4">
                {stats.map((stat, idx) => (
                    <div key={idx} className="col-md-4">
                        <div className="card">
                            <div className="card-body">
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <p className="text-muted mb-1 small">
                                            {stat.label}
                                        </p>
                                        <h3 className="mb-0">{stat.value}</h3>
                                    </div>
                                    <div
                                        className={`bg-${stat.color} text-white rounded d-flex align-items-center justify-content-center`}
                                        style={{
                                            width: "50px",
                                            height: "50px",
                                        }}
                                    >
                                        <i
                                            className={`bi ${stat.icon} fs-4`}
                                        ></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="card">
                <div className="card-header bg-white">
                    <div className="row">
                        <div className="col-md-6">
                            <h5 className="mb-0">Danh sách người dùng</h5>
                        </div>
                        <div className="col-md-6">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Tìm kiếm người dùng..."
                            />
                        </div>
                    </div>
                </div>
                <div className="card-body p-0">
                    <table className="table table-hover mb-0">
                        <thead className="table-light">
                            <tr>
                                <th>ID</th>
                                <th>Họ tên</th>
                                <th>Email</th>
                                <th>Số điện thoại</th>
                                <th>Vai trò</th>
                                <th>Trạng thái</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td>
                                        <strong>#{user.id}</strong>
                                    </td>
                                    <td>
                                        <div className="d-flex align-items-center gap-2">
                                            <div
                                                className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold"
                                                style={{
                                                    width: "35px",
                                                    height: "35px",
                                                }}
                                            >
                                                {user.name.charAt(0)}
                                            </div>
                                            <span>{user.name}</span>
                                        </div>
                                    </td>
                                    <td>{user.email}</td>
                                    <td>{user.phone}</td>
                                    <td>
                                        <span
                                            className={`badge bg-${getRoleBadge(
                                                user.role
                                            )}`}
                                        >
                                            {user.role}
                                        </span>
                                    </td>
                                    <td>
                                        <span
                                            className={`badge bg-${
                                                user.status === "active"
                                                    ? "success"
                                                    : "danger"
                                            }`}
                                        >
                                            {user.status === "active"
                                                ? "Hoạt động"
                                                : "Tạm khóa"}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-warning me-1"
                                            title="Chỉnh sửa"
                                        >
                                            <i className="bi bi-pencil"></i>
                                        </button>
                                        <button
                                            className="btn btn-sm btn-danger"
                                            title="Xóa"
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UserLayout;
