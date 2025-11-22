import React, { useState } from "react";

const Create = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        role: "User",
        status: "active",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Demo: Lưu người dùng thành công! ✓");
    };

    const handleCancel = () => {
        setForm({
            name: "",
            email: "",
            phone: "",
            role: "User",
            status: "active",
        });
    };

    return (
        <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center p-4">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-8 col-xl-6">
                        {/* Header */}
                        <div className="text-center mb-5">
                            <h1 className=" fw-bold text-dark mb-2">
                                Thêm Người Dùng Mới
                            </h1>
                            <p className="text-muted mb-0">
                                Điền thông tin để tạo tài khoản người dùng
                            </p>
                        </div>

                        {/* Form Card */}
                        <div className="card border-0 shadow-lg rounded-4">
                            <div className="card-body p-4 p-md-5">
                                <form onSubmit={handleSubmit}>
                                    {/* Name Input */}
                                    <div className="mb-4">
                                        <label className="form-label fw-semibold text-dark small mb-2">
                                            Họ và tên
                                        </label>
                                        <div className="input-group input-group-lg">
                                            <span className="input-group-text bg-light border-2 rounded-start-3">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="20"
                                                    height="20"
                                                    fill="currentColor"
                                                    className="bi bi-person text-secondary"
                                                    viewBox="0 0 16 16"
                                                >
                                                    <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z" />
                                                </svg>
                                            </span>
                                            <input
                                                type="text"
                                                className="form-control border-2 rounded-end-3"
                                                placeholder="Nguyễn Văn A"
                                                name="name"
                                                value={form.name}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>

                                    {/* Email Input */}
                                    <div className="mb-4">
                                        <label className="form-label fw-semibold text-dark small mb-2">
                                            Email
                                        </label>
                                        <div className="input-group input-group-lg">
                                            <span className="input-group-text bg-light border-2 rounded-start-3">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="20"
                                                    height="20"
                                                    fill="currentColor"
                                                    className="bi bi-envelope text-secondary"
                                                    viewBox="0 0 16 16"
                                                >
                                                    <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z" />
                                                </svg>
                                            </span>
                                            <input
                                                type="email"
                                                className="form-control border-2 rounded-end-3"
                                                placeholder="example@email.com"
                                                name="email"
                                                value={form.email}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>

                                    {/* Phone Input */}
                                    <div className="mb-4">
                                        <label className="form-label fw-semibold text-dark small mb-2">
                                            Số điện thoại
                                        </label>
                                        <div className="input-group input-group-lg">
                                            <span className="input-group-text bg-light border-2 rounded-start-3">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="20"
                                                    height="20"
                                                    fill="currentColor"
                                                    className="bi bi-telephone text-secondary"
                                                    viewBox="0 0 16 16"
                                                >
                                                    <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z" />
                                                </svg>
                                            </span>
                                            <input
                                                type="text"
                                                className="form-control border-2 rounded-end-3"
                                                placeholder="0912 345 678"
                                                name="phone"
                                                value={form.phone}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>

                                    {/* Role & Status Row */}
                                    <div className="row g-3 mb-5">
                                        {/* Role Select */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold text-dark small mb-2">
                                                Vai trò
                                            </label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-2 rounded-start-3">
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="20"
                                                        height="20"
                                                        fill="currentColor"
                                                        className="bi bi-shield-check text-secondary"
                                                        viewBox="0 0 16 16"
                                                    >
                                                        <path d="M5.338 1.59a61.44 61.44 0 0 0-2.837.856.481.481 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.725 10.725 0 0 0 2.287 2.233c.346.244.652.42.893.533.12.057.218.095.293.118a.55.55 0 0 0 .101.025.615.615 0 0 0 .1-.025c.076-.023.174-.061.294-.118.24-.113.547-.29.893-.533a10.726 10.726 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.855C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.87a1.54 1.54 0 0 1 1.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.775 11.775 0 0 1-2.517 2.453 7.159 7.159 0 0 1-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7.158 7.158 0 0 1-1.048-.625 11.777 11.777 0 0 1-2.517-2.453C1.928 10.487.545 7.169 1.141 2.692A1.54 1.54 0 0 1 2.185 1.43 62.456 62.456 0 0 1 5.072.56z" />
                                                        <path d="M10.854 5.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 7.793l2.646-2.647a.5.5 0 0 1 .708 0z" />
                                                    </svg>
                                                </span>
                                                <select
                                                    className="form-select border-2 rounded-end-3"
                                                    name="role"
                                                    value={form.role}
                                                    onChange={handleChange}
                                                >
                                                    <option value="Admin">
                                                        Admin
                                                    </option>
                                                    <option value="Manager">
                                                        Manager
                                                    </option>
                                                    <option value="User">
                                                        User
                                                    </option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold text-dark small mb-2">
                                                Trạng thái
                                            </label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-2 rounded-start-3">
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="20"
                                                        height="20"
                                                        fill="currentColor"
                                                        className="bi bi-activity text-secondary"
                                                        viewBox="0 0 16 16"
                                                    >
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M6 2a.5.5 0 0 1 .47.33L10 12.036l1.53-4.208A.5.5 0 0 1 12 7.5h3.5a.5.5 0 0 1 0 1h-3.15l-1.88 5.17a.5.5 0 0 1-.94 0L6 3.964 4.47 8.171A.5.5 0 0 1 4 8.5H.5a.5.5 0 0 1 0-1h3.15l1.88-5.17A.5.5 0 0 1 6 2Z"
                                                        />
                                                    </svg>
                                                </span>
                                                <select
                                                    className="form-select border-2 rounded-end-3"
                                                    name="status"
                                                    value={form.status}
                                                    onChange={handleChange}
                                                >
                                                    <option value="active">
                                                        Hoạt động
                                                    </option>
                                                    <option value="inactive">
                                                        Tạm khóa
                                                    </option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100 py-2 rounded-3 fw-semibold"
                                    >
                                        Tạo người dùng
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Footer Note */}
                        <p className="text-center text-muted small mt-4 mb-0">
                            🔒 Tất cả các trường đều được mã hóa và bảo mật
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Create;
