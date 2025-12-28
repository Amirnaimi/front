export default function Footer() {
  return (
    <>
    <footer className="footer">
      <div className="footer_l_r">
        <div className="footer_left">
          <h2 className="footer_left_h">JOURNO</h2>
          <p className="footer_left_p">
            To connect people with the beauty of the world <br/>
            through curated tours, sustainable travel options, <br/>
            and exceptional service.
          </p>
        </div>
        <div className="footer_right">
          <div className="footer_right_div">
            <h3 className="footer_right_h">About</h3>
            <a className="footer_right_list_item">About Us</a>
            <a className="footer_right_list_item">Our Mission</a>
            <a className="footer_right_list_item">Testimonials</a>
            <a className="footer_right_list_item">Careers</a>
            <a className="footer_right_list_item">Press & media</a>
          </div>
          <div className="footer_right_div">
            <h3 className="footer_right_h">Explore</h3>
            <a className="footer_right_list_item">Destinations</a>
            <a className="footer_right_list_item">Packages</a>
            <a className="footer_right_list_item">Last Minute Deals</a>
          </div>
          <div className="footer_right_div">
            <h3 className="footer_right_h">Support</h3>
            <a className="footer_right_list_item">Support Center</a>
            <a className="footer_right_list_item">FAQs</a>
            <a className="footer_right_list_item">Booking policies</a>
            <a className="footer_right_list_item">Cancellation & Refund Policy</a>
            <a className="footer_right_list_item">Travel Insurance Information</a>
          </div>
          <div className="footer_right_div">
            <h3 className="footer_right_h">Resources</h3>
            <a className="footer_right_list_item">Blog</a>
            <a className="footer_right_list_item">Travel Tips</a>
            <a className="footer_right_list_item">Packing Guides</a>
            <a className="footer_right_list_item">Visa & Passport Information</a>
            <a className="footer_right_list_item">Health & Safety</a>
          </div>
          <div className="footer_right_div">
            <h3 className="footer_right_h">Legal</h3>
            <a className="footer_right_list_item">Terms & Conditions</a>
            <a className="footer_right_list_item">Privacy Policy</a>
            <a className="footer_right_list_item">Cookie Policy</a>
            <a className="footer_right_list_item">Accessibility Statement</a>
          </div>
        </div>
      </div>
      <div className="footer_bottom">
        <div>© 2024 Journo, Inc.</div>
        <div className="footer-bottom-right">
          <p>English (US)</p>
          <p>€ EUR</p>
        </div>
      </div>
    </footer>
    </>
  );
}