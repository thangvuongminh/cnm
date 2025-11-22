const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="row">
                    <div className="col-lg-3">
                        <h2 className="footer-heading mb-4">ADTcar</h2>
                        <p>
                            Công ty bảo hành và sữa chữa ô tô hàng đầu Việt Nam,
                            cam kết mang lại dịch vụ tốt nhất cho khách hàng.
                        </p>
                    </div>
                    <div className="col-lg-8 ml-auto">
                        <div className="row">
                            <div className="col-lg-3">
                                <h2 className="footer-heading mb-4">
                                    Quick Links
                                </h2>
                                <ul className="list-unstyled">
                                    <li>
                                        <a href="#">Về chúng tôi</a>
                                    </li>
                                    <li>
                                        <a href="#">Lời chứng thưc</a>
                                    </li>
                                    <li>
                                        <a href="#">Bài viết của chúng tôi</a>
                                    </li>

                                    <li>
                                        <a href="#">Liên hệ với chúng tôi</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
export default Footer;
