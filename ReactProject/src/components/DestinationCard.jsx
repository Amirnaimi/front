export default function DestinationCard({ img, title }) {
  return (
    <div className="service">
      <a href="#" className="service_image">
        <img src={img} alt={title} className="service_image_img" />
      </a>
      <h2 className="service_title">{title}</h2>
    </div>
  );
}