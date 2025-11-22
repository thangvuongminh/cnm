import { NavLink } from "react-router-dom";

const Header = () => {
    return (
        <nav
            className="site-navigation text-right ml-auto d-none d-lg-block"
            role="navigation"
        >
            <ul className="site-menu main-menu js-clone-nav ml-auto">
                <li>
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Trang chủ
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Giới thiệu
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/services"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Dịch vụ
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/blog"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Bài viết
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/contact"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Liên hệ
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/dang-nhap"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Đăng nhập
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/dang-ky"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Đăng ký
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
};

export default Header;
