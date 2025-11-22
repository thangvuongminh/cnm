import React, { useEffect } from "react";
import useLegacyScripts from "../utils/useLegacyScripts";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function Contact() {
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
                                    <h1>Liên hệ chúng tôi</h1>
                                    <p>ADTcar luôn sẵn sàng hỗ trợ bạn 24/7</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="site-section bg-light" id="contact-section">
                    <div className="container">
                        <div className="row justify-content-center text-center">
                            <div className="col-7 text-center mb-5">
                                <h2>Liên hệ với chúng tôi</h2>
                                <p>
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipisicing elit. Nemo assumenda, dolorum
                                    necessitatibus eius earum voluptates sed!
                                </p>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-8 mb-5">
                                <form action="#" method="post">
                                    <div className="form-group row">
                                        <div className="col-md-6 mb-4 mb-lg-0">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Họ"
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Tên"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group row">
                                        <div className="col-md-12">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Email"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group row">
                                        <div className="col-md-12">
                                            <textarea
                                                name=""
                                                id=""
                                                className="form-control"
                                                placeholder="Tin nhắn của bạn."
                                                cols="30"
                                                rows="10"
                                            ></textarea>
                                        </div>
                                    </div>
                                    <div className="form-group row">
                                        <div className="col-md-6 mr-auto">
                                            <input
                                                type="submit"
                                                className="btn btn-block btn-primary text-white py-3 px-5"
                                                value="Gửi"
                                            />
                                        </div>
                                    </div>
                                </form>
                            </div>
                            <div className="col-lg-4 ml-auto">
                                <div className="bg-white p-3 p-md-5">
                                    <h3 className="text-black mb-4">
                                        Thông tin liên lạc
                                    </h3>
                                    <ul className="list-unstyled footer-link">
                                        <li className="d-block mb-3">
                                            <span className="d-block text-black">
                                                Address:
                                            </span>
                                            <span>
                                                ngõ 120, Yên Lãng, phường Thịnh
                                                Quang, Đống Đa, Hà Nội
                                            </span>
                                        </li>
                                        <li className="d-block mb-3">
                                            <span className="d-block text-black">
                                                Phone:
                                            </span>
                                            <span>+84 363636777</span>
                                        </li>
                                        <li className="d-block mb-3">
                                            <span className="d-block text-black">
                                                Email:
                                            </span>
                                            <span>chabotay@yourdomain.com</span>
                                        </li>
                                    </ul>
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
