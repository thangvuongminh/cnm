import React, { useEffect } from "react";
import useLegacyScripts from "../utils/useLegacyScripts";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function About() {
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
                                    <h1>Về chúng tôi</h1>
                                    <p>
                                        Lorem ipsum dolor sit amet consectetur
                                        adipisicing elit.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="site-section">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6 mb-5 mb-lg-0 order-lg-2">
                                <img
                                    src="/handyman-master/images/hero_2.jpg"
                                    alt="Image"
                                    className="img-fluid"
                                />
                            </div>
                            <div className="col-lg-4 mr-auto">
                                <h2>Công ty sửa chữa và bảo dưỡng xe</h2>
                                <p>
                                    Là công ty hàng đầu trong lĩnh vực sửa chữa
                                    và bảo dưỡng xe, chúng tôi cam kết mang lại
                                    dịch vụ tốt nhất cho khách hàng.
                                </p>
                                <p>
                                    Chúng tôi nhận mọi loại xe, từ xe máy đến ô
                                    tô, với đội ngũ kỹ thuật viên chuyên nghiệp
                                    và trang thiết bị hiện đại.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="site-section bg-light">
                    <div className="container">
                        <div className="row justify-content-center text-center mb-5 section-2-title">
                            <div className="col-md-6">
                                <h2 className="mb-4">
                                    Gặp gỡ đội ngũ của chúng tôi
                                </h2>
                            </div>
                        </div>
                        <div className="row align-items-stretch">
                            <div className="col-lg-4 col-md-6 mb-5">
                                <div className="post-entry-1 h-100 person-1">
                                    <img
                                        src="/handyman-master/images/person_1.jpg"
                                        alt="Image"
                                        className="img-fluid"
                                    />

                                    <div className="post-entry-1-contents">
                                        <span className="meta">
                                            Người sáng lập
                                        </span>
                                        <h2>Phạm Ninh Tây</h2>
                                        <p>
                                            Là người sáng lập công ty, với tầm
                                            nhìn và sứ mệnh mang lại dịch vụ tốt
                                            nhất cho khách hàng.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 mb-5">
                                <div className="post-entry-1 h-100 person-1">
                                    <img
                                        src="/handyman-master/images/person_2.jpg"
                                        alt="Image"
                                        className="img-fluid"
                                    />

                                    <div className="post-entry-1-contents">
                                        <span className="meta">
                                            Người sáng lập
                                        </span>
                                        <h2>Vương Nam Quảng</h2>
                                        <p>
                                            Là người con xứ Quảng, với đam mê
                                            sửa xe và khát khao xây dựng một đội
                                            ngũ chuyên nghiệp.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-4 col-md-6 mb-5">
                                <div className="post-entry-1 h-100 person-1">
                                    <img
                                        src="/handyman-master/images/person_3.jpg"
                                        alt="Image"
                                        className="img-fluid"
                                    />

                                    <div className="post-entry-1-contents">
                                        <span className="meta">
                                            Người sáng lập
                                        </span>
                                        <h2>Hồ Ngọc Hoàng Anh</h2>
                                        <p>
                                            Là 1 trong 3 người sáng lập công ty,
                                            với mong muốn mang lại dịch vụ sửa
                                            chữa xe tốt nhất cho khách hàng.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-4 col-md-6 mb-5">
                                <div className="post-entry-1 h-100 person-1">
                                    <img
                                        src="/handyman-master/images/person_4.jpg"
                                        alt="Image"
                                        className="img-fluid"
                                    />

                                    <div className="post-entry-1-contents">
                                        <span className="meta">Nhân viên</span>
                                        <h2>Nguyễn Minh Đại Dương</h2>
                                        <p>
                                            Là nhân viên kỹ thuật, với kinh
                                            nghiệm nhiều năm trong lĩnh vực sửa
                                            chữa xe.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-4 col-md-6 mb-5">
                                <div className="post-entry-1 h-100 person-1">
                                    <img
                                        src="/handyman-master/images/person_5.jpg"
                                        alt="Image"
                                        className="img-fluid"
                                    />

                                    <div className="post-entry-1-contents">
                                        <span className="meta">Nhân viên</span>
                                        <h2>Nguyễn Thùy Dương</h2>
                                        <p>
                                            Là nhân viên tiếp thị, với kỹ năng
                                            giao tiếp tốt, luôn tận tâm với
                                            khách hàng.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-4 col-md-6 mb-5">
                                <div className="post-entry-1 h-100 person-1">
                                    <img
                                        src="/handyman-master/images/person_1.jpg"
                                        alt="Image"
                                        className="img-fluid"
                                    />

                                    <div className="post-entry-1-contents">
                                        <span className="meta"> Nhân viên</span>
                                        <h2>Dương Nẵng Đà</h2>
                                        <p>
                                            Là nhân viên lâu năm trong công ty
                                            với nhiều kinh nghiệm sửa chữa xe.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="site-section">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6 mb-5 mb-lg-0">
                                <img
                                    src="/handyman-master/images/hero_1.jpg"
                                    alt="Image"
                                    className="img-fluid"
                                />
                            </div>
                            <div className="col-lg-4 ml-auto">
                                <h2>Lịch sử của chúng tôi</h2>
                                <p>
                                    Công ty chúng tôi là một trong những công ty
                                    sửa chữa, bảo dưỡng xe hàng đầu tại Việt
                                    Nam, với hơn 10 năm kinh nghiệm trong lĩnh
                                    vực này.
                                </p>
                                <p>
                                    Chúng tôi cam kết mang lại dịch vụ tốt nhất
                                    cho khách hàng, với đội ngũ kỹ thuật viên
                                    chuyên nghiệp và trang thiết bị hiện đại.
                                </p>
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
