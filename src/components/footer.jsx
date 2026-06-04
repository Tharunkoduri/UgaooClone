import { Link } from "react-router-dom";

function Footer() {
  return (
    <div>
      <div className="mt-4">
        <a href="https://play.google.com/store/apps/details?id=com.ugaoo.android" target="_blank">
          <img src="../public/download-app.png" width={1520} height={456} />
        </a>
      </div>
      <div className="text-center mt-2">
        <span className="bi bi-geo-alt fw-semibold">Shop Ugaoo products in:</span>
        <div className=" mt-2">
          <button className="rounded rounded-4 border-1">Mumbai</button>
          <button className="rounded rounded-4 border-1 mx-2 ">Pune</button>
          <button className="rounded rounded-4 border-1">Delhi</button>
          <button className=" rounded rounded-4 border-1 mx-2">Banglore</button>
        </div>
      </div>
      <footer className=" pt-5 mt-1">
        <div className="container">
          <div className="row py-2">
            <div className="col-md-3">
              <h6 className="fw-bold mb-3">ABOUT US</h6>
              <ul className="list-unstyled">
                <li>Our Story</li>
                <li>Contact Us</li>
                <li>Careers</li>
                <li>Locate Stores</li>
                <li>Own Grown</li>
                <li>Garden Services & Maintenance</li>
              </ul>
            </div>

            <div className="col-md-3">
              <h6 className="fw-bold mb-3 bi bi-headset"> CUSTOMER SUPPORT</h6>
              <ul className="list-unstyled">
                <li>Take The Plant Quiz</li>
                <li>Shipping Policy</li>
                <li>Terms and Conditions</li>
                <li>Privacy Policy</li>
                <li>Track Order</li>
                <li>FAQs</li>
                <li>Order Related Policy</li>
              </ul>
            </div>

            <div className="col-md-3">
              <h6 className="fw-bold mb-3">OFFERS & REWARDS</h6>
              <ul className="list-unstyled">
                <li>Plant Parent Rewards Club</li>
                <li>Ugaoo Coupons</li>
              </ul>
            </div>

            <div className="col-md-3">
              <h6 className="fw-bold mb-3">GET IN TOUCH</h6>
              <ul className="list-unstyled">
                <li><span className="bi bi-telephone"></span> Call Us: +91-9129912991</li>
                <li><span className="bi bi-whatsapp"></span> Whatsapp Us: +91-7090970909</li>
                <li><span className="bi bi-envelope"></span> Email Us: support@ugaoo.com</li>
                <li>
                  <span className="bi bi-geo-alt"></span>Pune, Maharashtra 411045
                </li>
              </ul>
            </div>
          </div>
          <hr className="my-4" />
          <div className="d-flex justify-content-between flex-wrap pb-3">
            <div>
              <p className="mb-1">
                &#169; 2026, Ugaoo. All rights reserved.
              </p>
              <p className="mb-0">
                Made in India  with love for Plant Lovers
              </p>
            </div>

            <div>
              <h6>Follow Us</h6>
              <div className="d-flex fs-4 cursor-pointer">
                <a href="https://www.facebook.com/ugaooindia" className="logo" target="_blank">
                  <span className="bi bi-facebook text-primary"></span>
                </a>
                <a href="https://x.com/Ugaooindia" className="logo" target="_blank">
                  <span className="bi bi-twitter text-dark"></span>
                </a>
                <a href="https://www.instagram.com/ugaoo/" className="logo" target="_blank">
                  <span className="bi bi-instagram insta-button"></span>
                </a>
                <a href="https://in.linkedin.com/company/ugaoo" className="logo" target="_blank">
                  <span className="bi bi-linkedin text-primary"></span>
                </a>
                <a href="https://www.youtube.com/channel/UCr7jDFF5MO-4-BtcrVDNVxA" className="logo" target="_blank">
                  <span className="bi bi-youtube text-danger"></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}


export default Footer;