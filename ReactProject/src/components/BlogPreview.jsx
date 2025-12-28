export default function BlogPreview() {
  return (
    <>
    <div className="bottom_header">
      <div className="bottom_header_content">
        <h1 className="bottom_header_content_title">Plan Smarter,<br/>Travel Better</h1>
        <p className="bottom_header_content_caption">From Packing Hacks to Dream Destinations <br/> -Explore Our Blog Today</p>
        <a href="#" className="bottom_header_content_button">Start Exploring Our Blog!</a>
      </div>
      <div className="bottom_header_img">
        <div className="bottom_header_img_1">
          <img src="/images/content1.png" alt="content1" className="bottom_header_img_item" />
          <span className="bottom_header_img_span1">Tips</span>
          <p className="bottom_header_img_p1">How to Pack Like a Pro: Essential Tips for Every Traveler</p>
        </div>
        <div className="bottom_header_img_2">
          <img src="/images/italy.png" alt="content2" className="bottom_header_img_item2" />
          <span className="bottom_header_img_span2">Destinations</span>
          <p className="bottom_header_img_p2">How to Spend 3 Days in New York City Like a Local</p>
        </div>
      </div>
    </div>
    </>
  );
}