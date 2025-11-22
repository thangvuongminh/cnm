import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm({ mode: "onBlur" });

    const passwordValue = watch("password");

    const onSubmit = (data) => {
        const payload = {
            name: data.name?.trim() ?? "",
            email: (data.email ?? "").toLowerCase().trim(),
            password: data.password ?? "",
            address: data.address?.trim() ?? "",
        };
        localStorage.setItem("user", JSON.stringify(payload));
        alert("Đăng ký thành công! Bạn có thể đăng nhập.");
        navigate("/dang-nhap");
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Tạo tài khoản</h1>
                <p className="sub">Vui lòng điền đầy đủ thông tin.</p>

                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    {/* NAME */}
                    <div className="field">
                        <label>Họ và tên</label>
                        <input
                            type="text"
                            placeholder="Nguyễn Văn A"
                            {...register("name", {
                                required: "Vui lòng nhập tên",
                                minLength: {
                                    value: 2,
                                    message: "Tên tối thiểu 2 ký tự",
                                },
                            })}
                        />
                        {errors.name && (
                            <span className="err">{errors.name.message}</span>
                        )}
                    </div>

                    {/* EMAIL */}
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

                    {/* PASSWORD */}
                    <div className="field">
                        <label>Mật khẩu</label>
                        <input
                            type="password"
                            placeholder="Tối thiểu 6 ký tự"
                            {...register("password", {
                                required: "Vui lòng nhập mật khẩu",
                                minLength: {
                                    value: 6,
                                    message: "Ít nhất 6 ký tự",
                                },
                            })}
                        />
                        {errors.password && (
                            <span className="err">
                                {errors.password.message}
                            </span>
                        )}
                    </div>

                    {/* CONFIRM PASSWORD */}
                    <div className="field">
                        <label>Xác nhận mật khẩu</label>
                        <input
                            type="password"
                            placeholder="Nhập lại mật khẩu"
                            {...register("confirmPassword", {
                                required: "Vui lòng nhập lại mật khẩu",
                                validate: (value) =>
                                    value === passwordValue ||
                                    "Mật khẩu không khớp",
                            })}
                        />
                        {errors.confirmPassword && (
                            <span className="err">
                                {errors.confirmPassword.message}
                            </span>
                        )}
                    </div>

                    {/* ADDRESS */}
                    <div className="field">
                        <label>Địa chỉ</label>
                        <input
                            type="text"
                            placeholder="Số nhà, đường, phường/xã..."
                            {...register("address", {
                                required: "Vui lòng nhập địa chỉ",
                                minLength: {
                                    value: 4,
                                    message: "Địa chỉ quá ngắn",
                                },
                            })}
                        />
                        {errors.address && (
                            <span className="err">
                                {errors.address.message}
                            </span>
                        )}
                    </div>

                    {/* BUTTON */}
                    <button
                        className="btn"
                        type="submit"
                        disabled={isSubmitting}
                    >
                        Đăng ký
                    </button>
                </form>

                <p className="muted">
                    Đã có tài khoản? <a href="/dang-nhap">Đăng nhập</a>
                </p>
            </div>
        </div>
    );
}
