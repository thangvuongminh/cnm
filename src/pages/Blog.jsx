import React, { useEffect } from "react";
import useLegacyScripts from "../utils/useLegacyScripts";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function Blog() {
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
                                    <h1>Bài viết của chúng tôi</h1>
                                    <p>Xem các bài viết mới nhất</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="site-section bg-light">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-4 col-md-6 mb-4">
                                <div className="post-entry-1 h-100">
                                    <a href="/handyman-master/single.html">
                                        <img
                                            src="/handyman-master/images/img_1.jpg"
                                            alt="Image"
                                            className="img-fluid"
                                        />
                                    </a>
                                    <div className="post-entry-1-contents">
                                        <h2>
                                            <a href="/handyman-master/single.html">
                                                The best car rent in the entire
                                                planet
                                            </a>
                                        </h2>
                                        <span className="meta d-inline-block mb-3">
                                            July 17, 2019{" "}
                                            <span className="mx-2">by</span>{" "}
                                            <a href="#">Admin</a>
                                        </span>
                                        <p>
                                            Lorem ipsum dolor sit amet,
                                            consectetur adipisicing elit.
                                            Dolores eos soluta, dolore harum
                                            molestias consectetur.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 mb-4">
                                <div className="post-entry-1 h-100">
                                    <a href="/handyman-master/single.html">
                                        <img
                                            src="/handyman-master/images/img_2.jpg"
                                            alt="Image"
                                            className="img-fluid"
                                        />
                                    </a>
                                    <div className="post-entry-1-contents">
                                        <h2>
                                            <a href="/handyman-master/single.html">
                                                The best car rent in the entire
                                                planet
                                            </a>
                                        </h2>
                                        <span className="meta d-inline-block mb-3">
                                            July 17, 2019{" "}
                                            <span className="mx-2">by</span>{" "}
                                            <a href="#">Admin</a>
                                        </span>
                                        <p>
                                            Lorem ipsum dolor sit amet,
                                            consectetur adipisicing elit.
                                            Dolores eos soluta, dolore harum
                                            molestias consectetur.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-4 col-md-6 mb-4">
                                <div className="post-entry-1 h-100">
                                    <a href="/handyman-master/single.html">
                                        <img
                                            src="/handyman-master/images/img_3.jpg"
                                            alt="Image"
                                            className="img-fluid"
                                        />
                                    </a>
                                    <div className="post-entry-1-contents">
                                        <h2>
                                            <a href="/handyman-master/single.html">
                                                The best car rent in the entire
                                                planet
                                            </a>
                                        </h2>
                                        <span className="meta d-inline-block mb-3">
                                            July 17, 2019{" "}
                                            <span className="mx-2">by</span>{" "}
                                            <a href="#">Admin</a>
                                        </span>
                                        <p>
                                            Lorem ipsum dolor sit amet,
                                            consectetur adipisicing elit.
                                            Dolores eos soluta, dolore harum
                                            molestias consectetur.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-4 col-md-6 mb-4">
                                <div className="post-entry-1 h-100">
                                    <a href="/handyman-master/single.html">
                                        <img
                                            src="/handyman-master/images/img_4.jpg"
                                            alt="Image"
                                            className="img-fluid"
                                        />
                                    </a>
                                    <div className="post-entry-1-contents">
                                        <h2>
                                            <a href="/handyman-master/single.html">
                                                The best car rent in the entire
                                                planet
                                            </a>
                                        </h2>
                                        <span className="meta d-inline-block mb-3">
                                            July 17, 2019{" "}
                                            <span className="mx-2">by</span>{" "}
                                            <a href="#">Admin</a>
                                        </span>
                                        <p>
                                            Lorem ipsum dolor sit amet,
                                            consectetur adipisicing elit.
                                            Dolores eos soluta, dolore harum
                                            molestias consectetur.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 mb-4">
                                <div className="post-entry-1 h-100">
                                    <a href="/handyman-master/single.html">
                                        <img
                                            src="/handyman-master/images/img_2.jpg"
                                            alt="Image"
                                            className="img-fluid"
                                        />
                                    </a>
                                    <div className="post-entry-1-contents">
                                        <h2>
                                            <a href="/handyman-master/single.html">
                                                The best car rent in the entire
                                                planet
                                            </a>
                                        </h2>
                                        <span className="meta d-inline-block mb-3">
                                            July 17, 2019{" "}
                                            <span className="mx-2">by</span>{" "}
                                            <a href="#">Admin</a>
                                        </span>
                                        <p>
                                            Lorem ipsum dolor sit amet,
                                            consectetur adipisicing elit.
                                            Dolores eos soluta, dolore harum
                                            molestias consectetur.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-4 col-md-6 mb-4">
                                <div className="post-entry-1 h-100">
                                    <a href="/handyman-master/single.html">
                                        <img
                                            src="/handyman-master/images/img_3.jpg"
                                            alt="Image"
                                            className="img-fluid"
                                        />
                                    </a>
                                    <div className="post-entry-1-contents">
                                        <h2>
                                            <a href="/handyman-master/single.html">
                                                The best car rent in the entire
                                                planet
                                            </a>
                                        </h2>
                                        <span className="meta d-inline-block mb-3">
                                            July 17, 2019{" "}
                                            <span className="mx-2">by</span>{" "}
                                            <a href="#">Admin</a>
                                        </span>
                                        <p>
                                            Lorem ipsum dolor sit amet,
                                            consectetur adipisicing elit.
                                            Dolores eos soluta, dolore harum
                                            molestias consectetur.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 mt-5 text-center">
                                <span className="p-3">1</span>
                                <a href="#" className="p-3">
                                    2
                                </a>
                                <a href="#" className="p-3">
                                    3
                                </a>
                                <a href="#" className="p-3">
                                    4
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer></Footer>
            </div>
        </>
    );
}
