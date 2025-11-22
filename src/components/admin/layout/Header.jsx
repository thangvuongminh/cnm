import React from "react";

const Header = () => {
    return (
        <nav className="navbar bg-white border-bottom">
            <div className="container-fluid px-4">
                {/* Search Box */}
                <div className="flex-grow-1" style={{ maxWidth: "400px" }}>
                    <input
                        type="text"
                        className="form-control bg-light border-0"
                        placeholder="Tìm kiếm..."
                    />
                </div>

                {/* Right Icons */}
                <div className="d-flex align-items-center gap-3">
                    {/* Bell Icon */}
                    <div className="position-relative">
                        <i className="bi bi-bell fs-5"></i>
                        <span
                            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                            style={{ fontSize: "8px" }}
                        >
                            3
                        </span>
                    </div>

                    {/* Message Icon */}
                    <i className="bi bi-chat-dots fs-5"></i>

                    {/* User Avatar & Name */}
                    <div className="dropdown">
                        <button
                            className="btn btn-dark d-flex align-items-center gap-2 rounded-pill"
                            data-bs-toggle="dropdown"
                        >
                            <div
                                className="bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center fw-bold"
                                style={{ width: "30px", height: "30px" }}
                            >
                                A
                            </div>
                            <span className="small">Admin</span>
                            <i className="bi bi-chevron-down small"></i>
                        </button>

                        <ul className="dropdown-menu dropdown-menu-end">
                            <li>
                                <a className="dropdown-item" href="#">
                                    <i className="bi bi-person me-2"></i>Tài
                                    khoản
                                </a>
                            </li>
                            <li>
                                <a className="dropdown-item" href="#">
                                    <i className="bi bi-gear me-2"></i>Cài đặt
                                </a>
                            </li>
                            <li>
                                <hr className="dropdown-divider" />
                            </li>
                            <li>
                                <a
                                    className="dropdown-item text-danger"
                                    href="#"
                                >
                                    <i className="bi bi-box-arrow-right me-2"></i>
                                    Đăng xuất
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Header;
