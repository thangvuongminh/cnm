    import React, { useEffect } from 'react'
    import useLegacyScripts from '../utils/useLegacyScripts'

    export default function Cars() {
      useLegacyScripts(["/handyman-master/js/jquery-3.3.1.min.js", "/handyman-master/js/popper.min.js", "/handyman-master/js/bootstrap.min.js", "/handyman-master/js/owl.carousel.min.js", "/handyman-master/js/jquery.sticky.js", "/handyman-master/js/jquery.waypoints.min.js", "/handyman-master/js/jquery.animateNumber.min.js", "/handyman-master/js/jquery.fancybox.min.js", "/handyman-master/js/jquery.easing.1.3.js", "/handyman-master/js/bootstrap-datepicker.min.js", "/handyman-master/js/aos.js", "/handyman-master/js/main.js"])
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



  <header className="site-navbar site-navbar-target" role="banner">

    <div className="container">
      <div className="row align-items-center position-relative">

        <div className="col-3 ">
          <div className="site-logo">
            <a href="/handyman-master/index.html">CarRent</a>
          </div>
        </div>

        <div className="col-9  text-right">


          <span className="d-inline-block d-lg-none"><a href="#" className="text-white site-menu-toggle js-menu-toggle py-5 text-white"><span className="icon-menu h3 text-white"></span></a></span>



          <nav className="site-navigation text-right ml-auto d-none d-lg-block" role="navigation">
            <ul className="site-menu main-menu js-clone-nav ml-auto ">
              <li><a href="/handyman-master/index.html" className="nav-link">Home</a></li>
              <li><a href="/handyman-master/services.html" className="nav-link">Services</a></li>
              <li className="active"><a href="/handyman-master/cars.html" className="nav-link">Cars</a></li>
              <li><a href="/handyman-master/about.html" className="nav-link">About</a></li>
              <li><a href="/handyman-master/blog.html" className="nav-link">Blog</a></li>
              <li><a href="/handyman-master/contact.html" className="nav-link">Contact</a></li>
            </ul>
          </nav>
        </div>


      </div>
    </div>

  </header>

<div className="ftco-blocks-cover-1">
  <div className="ftco-cover-1 overlay innerpage" style={{ backgroundImage: "url('images/hero_2.jpg')" }}>
    <div className="container">
      <div className="row align-items-center justify-content-center">
        <div className="col-lg-6 text-center">
          <h1>Our For Rent Cars</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>
      </div>
    </div>
  </div>
</div>

<div className="site-section bg-light">
  <div className="container">
    <div className="row">
      <div className="col-lg-4 col-md-6 mb-4">
        <div className="item-1">
            <a href="#"><img src="/handyman-master/images/img_1.jpg" alt="Image" className="img-fluid" /></a>
            <div className="item-1-contents">
              <div className="text-center">
              <h3><a href="#">Range Rover S64 Coupe</a></h3>
              <div className="rating">
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
              </div>
              <div className="rent-price"><span>$250/</span>day</div>
              </div>
              <ul className="specs">
                <li>
                  <span>Doors</span>
                  <span className="spec">4</span>
                </li>
                <li>
                  <span>Seats</span>
                  <span className="spec">5</span>
                </li>
                <li>
                  <span>Transmission</span>
                  <span className="spec">Automatic</span>
                </li>
                <li>
                  <span>Minium age</span>
                  <span className="spec">18 years</span>
                </li>
              </ul>
              <div className="d-flex action">
                <a href="/handyman-master/contact.html" className="btn btn-primary">Rent Now</a>
              </div>
            </div>
          </div>
      </div>

      <div className="col-lg-4 col-md-6 mb-4">
        <div className="item-1">
            <a href="#"><img src="/handyman-master/images/img_2.jpg" alt="Image" className="img-fluid" /></a>
            <div className="item-1-contents">
              <div className="text-center">
              <h3><a href="#">Range Rover S64 Coupe</a></h3>
              <div className="rating">
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
              </div>
              <div className="rent-price"><span>$250/</span>day</div>
              </div>
              <ul className="specs">
                <li>
                  <span>Doors</span>
                  <span className="spec">4</span>
                </li>
                <li>
                  <span>Seats</span>
                  <span className="spec">5</span>
                </li>
                <li>
                  <span>Transmission</span>
                  <span className="spec">Automatic</span>
                </li>
                <li>
                  <span>Minium age</span>
                  <span className="spec">18 years</span>
                </li>
              </ul>
              <div className="d-flex action">
                <a href="/handyman-master/contact.html" className="btn btn-primary">Rent Now</a>
              </div>
            </div>
          </div>
      </div>


      <div className="col-lg-4 col-md-6 mb-4">
        <div className="item-1">
            <a href="#"><img src="/handyman-master/images/img_3.jpg" alt="Image" className="img-fluid" /></a>
            <div className="item-1-contents">
              <div className="text-center">
              <h3><a href="#">Range Rover S64 Coupe</a></h3>
              <div className="rating">
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
              </div>
              <div className="rent-price"><span>$250/</span>day</div>
              </div>
              <ul className="specs">
                <li>
                  <span>Doors</span>
                  <span className="spec">4</span>
                </li>
                <li>
                  <span>Seats</span>
                  <span className="spec">5</span>
                </li>
                <li>
                  <span>Transmission</span>
                  <span className="spec">Automatic</span>
                </li>
                <li>
                  <span>Minium age</span>
                  <span className="spec">18 years</span>
                </li>
              </ul>
              <div className="d-flex action">
                <a href="/handyman-master/contact.html" className="btn btn-primary">Rent Now</a>
              </div>
            </div>
          </div>
      </div>

      <div className="col-lg-4 col-md-6 mb-4">
        <div className="item-1">
            <a href="#"><img src="/handyman-master/images/img_1.jpg" alt="Image" className="img-fluid" /></a>
            <div className="item-1-contents">
              <div className="text-center">
              <h3><a href="#">Range Rover S64 Coupe</a></h3>
              <div className="rating">
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
              </div>
              <div className="rent-price"><span>$250/</span>day</div>
              </div>
              <ul className="specs">
                <li>
                  <span>Doors</span>
                  <span className="spec">4</span>
                </li>
                <li>
                  <span>Seats</span>
                  <span className="spec">5</span>
                </li>
                <li>
                  <span>Transmission</span>
                  <span className="spec">Automatic</span>
                </li>
                <li>
                  <span>Minium age</span>
                  <span className="spec">18 years</span>
                </li>
              </ul>
              <div className="d-flex action">
                <a href="/handyman-master/contact.html" className="btn btn-primary">Rent Now</a>
              </div>
            </div>
          </div>
      </div>

      <div className="col-lg-4 col-md-6 mb-4">
        <div className="item-1">
            <a href="#"><img src="/handyman-master/images/img_2.jpg" alt="Image" className="img-fluid" /></a>
            <div className="item-1-contents">
              <div className="text-center">
              <h3><a href="#">Range Rover S64 Coupe</a></h3>
              <div className="rating">
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
              </div>
              <div className="rent-price"><span>$250/</span>day</div>
              </div>
              <ul className="specs">
                <li>
                  <span>Doors</span>
                  <span className="spec">4</span>
                </li>
                <li>
                  <span>Seats</span>
                  <span className="spec">5</span>
                </li>
                <li>
                  <span>Transmission</span>
                  <span className="spec">Automatic</span>
                </li>
                <li>
                  <span>Minium age</span>
                  <span className="spec">18 years</span>
                </li>
              </ul>
              <div className="d-flex action">
                <a href="/handyman-master/contact.html" className="btn btn-primary">Rent Now</a>
              </div>
            </div>
          </div>
      </div>


      <div className="col-lg-4 col-md-6 mb-4">
        <div className="item-1">
            <a href="#"><img src="/handyman-master/images/img_3.jpg" alt="Image" className="img-fluid" /></a>
            <div className="item-1-contents">
              <div className="text-center">
              <h3><a href="#">Range Rover S64 Coupe</a></h3>
              <div className="rating">
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
                <span className="icon-star text-warning"></span>
              </div>
              <div className="rent-price"><span>$250/</span>day</div>
              </div>
              <ul className="specs">
                <li>
                  <span>Doors</span>
                  <span className="spec">4</span>
                </li>
                <li>
                  <span>Seats</span>
                  <span className="spec">5</span>
                </li>
                <li>
                  <span>Transmission</span>
                  <span className="spec">Automatic</span>
                </li>
                <li>
                  <span>Minium age</span>
                  <span className="spec">18 years</span>
                </li>
              </ul>
              <div className="d-flex action">
                <a href="/handyman-master/contact.html" className="btn btn-primary">Rent Now</a>
              </div>
            </div>
          </div>
      </div>


      <div className="col-12">
        <span className="p-3">1</span>
        <a href="#" className="p-3">2</a>
        <a href="#" className="p-3">3</a>
        <a href="#" className="p-3">4</a>
      </div>
    </div>
  </div>
</div>

<div className="container site-section mb-5">
  <div className="row justify-content-center text-center">
    <div className="col-7 text-center mb-5">
      <h2>How it works</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nemo assumenda, dolorum necessitatibus eius earum voluptates sed!</p>
    </div>
  </div>
  <div className="how-it-works d-flex">
    <div className="step">
      <span className="number"><span>01</span></span>
      <span className="caption">Time &amp; Place</span>
    </div>
    <div className="step">
      <span className="number"><span>02</span></span>
      <span className="caption">Car</span>
    </div>
    <div className="step">
      <span className="number"><span>03</span></span>
      <span className="caption">Details</span>
    </div>
    <div className="step">
      <span className="number"><span>04</span></span>
      <span className="caption">Checkout</span>
    </div>
    <div className="step">
      <span className="number"><span>05</span></span>
      <span className="caption">Done</span>
    </div>

  </div>
</div>



<footer className="site-footer">
  <div className="container">
    <div className="row">
      <div className="col-lg-3">
        <h2 className="footer-heading mb-4">About Us</h2>
            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. </p>
      </div>
      <div className="col-lg-8 ml-auto">
        <div className="row">
          <div className="col-lg-3">
            <h2 className="footer-heading mb-4">Quick Links</h2>
            <ul className="list-unstyled">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Testimonials</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
          <div className="col-lg-3">
            <h2 className="footer-heading mb-4">Quick Links</h2>
            <ul className="list-unstyled">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Testimonials</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
          <div className="col-lg-3">
            <h2 className="footer-heading mb-4">Quick Links</h2>
            <ul className="list-unstyled">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Testimonials</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
          <div className="col-lg-3">
            <h2 className="footer-heading mb-4">Quick Links</h2>
            <ul className="list-unstyled">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Testimonials</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div className="row pt-5 mt-5 text-center">
      <div className="col-md-12">
        <div className="border-top pt-5">
          <p>

        Copyright &copy; All rights reserved | This template is made with <i className="icon-heart text-danger" aria-hidden="true"></i> by <a href="https://colorlib.com" target="_blank" >Colorlib</a>

        </p>
        </div>
      </div>

    </div>
  </div>
</footer>

</div>
















        </>
      )
    }
