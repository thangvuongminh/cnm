import React, { useEffect } from "react";
import useLegacyScripts from "../utils/useLegacyScripts";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function Services() {
    useLegacyScripts([
        "/handyman-master/js/jquery-3.3.1.min.js",
        "/handyman-master/js/popper.min.js",
        "/handyman-master/js/bootstrap.min.js",
        "/handyman-master/js/owl.carousel.min.js",
        "/handyman-master/js/jquery.sticky.js",
        "/handyman-master/js/jquery.waypoints.min.js",
        "/handyman-master/js/jquery.animateNumber.min.js",
        "/handyman-master/js/jquery.fancybox.min.js",
        "/handyman-master/js/jquery.easing.1.3.js",
        "/handyman-master/js/bootstrap-datepicker.min.js",
        "/handyman-master/js/aos.js",
        "/handyman-master/js/main.js",
    ]);
    return (
        <>
            <div className="site-wrap" id="home-section">
                <div className="site-mobile-menu site-navbar-target">
                    <div className="site-mobile-menu-header">
                        <div className="site-mobile-menu-close mt-3">
                            <span className="icon-close2 js-menu-toggle"></span>
                        </div>
                    </div>
                    <div className="site-mobile-menu-body"></div>
                </div>

                <header
                    className="site-navbar site-navbar-target"
                    role="banner"
                >
                    <div className="container">
                        <div className="row align-items-center position-relative">
                            <div className="col-3 ">
                                <div className="site-logo">
                                    <a href="/handyman-master/index.html">
                                        <strong>ADT</strong>car{" "}
                                        <span className="text-primary">.</span>{" "}
                                    </a>
                                </div>
                            </div>

                            <div className="col-9  text-right">
                                <span className="d-inline-block d-lg-none">
                                    <a
                                        href="#"
                                        className="text-white site-menu-toggle js-menu-toggle py-5 text-white"
                                    >
                                        <span className="icon-menu h3 text-white"></span>
                                    </a>
                                </span>

                                <Header></Header>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="ftco-blocks-cover-1">
                    <div
                        className="ftco-cover-1 overlay innerpage"
                        style={{ backgroundImage: "url('images/hero_2.jpg')" }}
                    >
                        <div className="container">
                            <div className="row align-items-center justify-content-center">
                                <div className="col-lg-6 text-center">
                                    <h1>Dịch vụ của chúng tôi</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div
                    className="site-section"
                    style={{ backgroundColor: "#dedffe" }}
                >
                    <div className="container">
                        <div className="row align-items-stretch">
                            <div className="col-md-6 mb-5 mb-lg-5 col-lg-4">
                                <div className="service-2 h-100">
                                    <div className="svg">
                                        <img
                                            src="/handyman-master/images/flaticon/svg/001-renovation.svg"
                                            alt="Image"
                                            className=""
                                        />
                                    </div>

                                    <h3>
                                        <span>Bảo dưỡng định kỳ</span>
                                    </h3>
                                    <p>
                                        Thay dầu nhớt, kiểm tra phanh, lốp, ắc
                                        quy, vệ sinh lọc gió, kiểm tra tổng quát
                                        giúp xe hoạt động ổn định và bền bỉ.
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-6 mb-5 mb-lg-5 col-lg-4">
                                <div className="service-2 h-100">
                                    <div className="svg">
                                        <img
                                            src="/handyman-master/images/flaticon/svg/002-shovel.svg"
                                            alt="Image"
                                            className=""
                                        />
                                    </div>

                                    <h3>
                                        <span>
                                            Sửa chữa cơ – điện – động cơ
                                        </span>
                                    </h3>
                                    <p>
                                        Khắc phục hư hỏng động cơ, hộp số, hệ
                                        thống treo, hệ thống điện – điện tử,
                                        ECU, cảm biến…
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-6 mb-5 mb-lg-5 col-lg-4">
                                <div className="service-2 h-100">
                                    <div className="svg">
                                        <img
                                            src="/handyman-master/images/flaticon/svg/003-bulldozer.svg"
                                            alt="Image"
                                            className=""
                                        />
                                    </div>

                                    <h3>
                                        <span>Chăm sóc & làm đẹp xe</span>
                                    </h3>
                                    <p>
                                        Rửa xe cao cấp, đánh bóng, phủ ceramic,
                                        chăm sóc nội thất, khử mùi – diệt khuẩn.
                                    </p>
                                </div>
                            </div>

                            <div className="col-md-6 mb-5 mb-lg-5 col-lg-4">
                                <div className="service-2 h-100">
                                    <div className="svg">
                                        <img
                                            src="/handyman-master/images/flaticon/svg/004-house-plan.svg"
                                            alt="Image"
                                            className=""
                                        />
                                    </div>

                                    <h3>
                                        <span>Lốp, phanh & hệ thống treo</span>
                                    </h3>
                                    <p>
                                        Thay lốp, cân bằng động, căn chỉnh thước
                                        lái, kiểm tra phanh, ABS, giảm xóc.
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-6 mb-5 mb-lg-5 col-lg-4">
                                <div className="service-2 h-100">
                                    <div className="svg">
                                        <img
                                            src="/handyman-master/images/flaticon/svg/005-fence.svg"
                                            alt="Image"
                                            className=""
                                        />
                                    </div>

                                    <h3>
                                        <span>
                                            Điều hoà, ắc quy & hệ thống điện
                                        </span>
                                    </h3>
                                    <p>
                                        Nạp gas, vệ sinh giàn lạnh, kiểm tra máy
                                        nén; thay ắc quy, kiểm tra sạc, sửa chữa
                                        điện xe.
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-6 mb-5 mb-lg-5 col-lg-4">
                                <div className="service-2 h-100">
                                    <div className="svg">
                                        <img
                                            src="/handyman-master/images/flaticon/svg/006-wheelbarrow.svg"
                                            alt="Image"
                                            className=""
                                        />
                                    </div>

                                    <h3>
                                        <span>Đồng sơn & phục hồi thân vỏ</span>
                                    </h3>
                                    <p>
                                        Sơn xe, sửa móp méo, xử lý trầy xước,
                                        khôi phục ngoại thất về trạng thái như
                                        mới.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="site-section bg-light">
                    <div className="container">
                        <div className="row mb-5">
                            <div className="col-md-4 mx-auto">
                                <h2 className="line-bottom text-center">
                                    Lời chứng thực
                                </h2>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="testimonial-3">
                                    <blockquote>
                                        Công ty luôn cung cấp dịch vụ tuyệt vời
                                        và đội ngũ nhân viên rất chuyên nghiệp.
                                        Tôi rất hài lòng với dịch vụ của họ.
                                    </blockquote>
                                    <div className="vcard d-flex align-items-center">
                                        <div className="img-wrap mr-3">
                                            <img
                                                src="/handyman-master/images/person_1.jpg"
                                                alt="Image"
                                                className="img-fluid"
                                            />
                                        </div>
                                        <div>
                                            <span className="d-block">
                                                Nguyễn Văn Long
                                            </span>
                                            <span className="position">
                                                Khách hàng
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="testimonial-3">
                                    <blockquote>
                                        Tôi thấy rất ấn tượng với sự tận tâm và
                                        chuyên nghiệp của đội ngũ công ty. Họ đã
                                        giúp tôi sửa chữa xe một cách nhanh
                                        chóng và hiệu quả.
                                    </blockquote>
                                    <div className="vcard d-flex align-items-center">
                                        <div className="img-wrap mr-3">
                                            <img
                                                src="/handyman-master/images/person_2.jpg"
                                                alt="Image"
                                                className="img-fluid"
                                            />
                                        </div>
                                        <div>
                                            <span className="d-block">
                                                Tô Bình An
                                            </span>
                                            <span className="position">
                                                Khách hàng
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer></Footer>
            </div>
        </>
    );
}
