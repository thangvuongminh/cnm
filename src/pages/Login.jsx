import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

export default function Login() {
    const navigate = useNavigate();
    const [serverError, setServerError] = useState("");
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
    } = useForm({ mode: "onBlur" });

    const onSubmit = (data) => {
        setServerError("");
        let saved = null;
        try {
            saved = JSON.parse(localStorage.getItem("user") || "null");
        } catch {}

        if (!saved) {
            setServerError(
                "Chưa có tài khoản nào được đăng ký trên trình duyệt này."
            );
            return;
        }
        if (
            saved.email === (data.email || "").toLowerCase().trim() &&
            saved.password === data.password
        ) {
            localStorage.setItem("auth", "1");
            alert("Đăng nhập thành công!");
            navigate("/");
        } else {
            setError("password", { message: "Email hoặc mật khẩu không đúng" });
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card auth-card--login">
                <div className="auth-brand">
                    <span className="auth-logo-dot" />
                    <span className="auth-logo-text">ADTcar</span>
                </div>

                <h1 className="auth-title">Đăng nhập</h1>
                <p className="auth-sub">
                    Chào mừng quay lại 👋 <br />
                    Nhập email và mật khẩu để tiếp tục.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <div className="field">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="email@domain.com"
                            {...register("email", {
                                required: "Vui lòng nhập email",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Email không hợp lệ",
                                },
                            })}
                        />
                        {errors.email && (
                            <span className="err">{errors.email.message}</span>
                        )}
                    </div>

                    <div className="field">
                        <label>Mật khẩu</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            {...register("password", {
                                required: "Vui lòng nhập mật khẩu",
                            })}
                        />
                        {errors.password && (
                            <span className="err">
                                {errors.password.message}
                            </span>
                        )}
                    </div>

                    {serverError && <div className="alert">{serverError}</div>}

                    <button
                        className="btn btn--full"
                        type="submit"
                        disabled={isSubmitting}
                    >
                        Đăng nhập
                    </button>
                </form>

                <p className="auth-footer-text">
                    Chưa có tài khoản?{" "}
                    <Link to="/dang-ky" className="auth-link">
                        Đăng ký ngay
                    </Link>
                </p>
            </div>
        </div>
    );
}
