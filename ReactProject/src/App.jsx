import { Routes, Route, useParams } from 'react-router-dom';
import { useAppData } from './context/AppContext.jsx';
import Header from "./components/header.jsx";
import DestinationCard from "./components/DestinationCard.jsx";
import PackageCard from "./components/PackageCard.jsx";
import CityGrid from "./components/CityGrid.jsx";
import BlogPreview from "./components/BlogPreview.jsx";
import TagList from "./components/TagList.jsx";
import Footer from "./components/Footer.jsx";

// Custom Hook (داخل همین فایل — دیگر فایل جدا نمی‌خوای)
function usePackage(id) {
  const { packages } = useAppData();
  const tour = packages.find(pkg => pkg.id === Number(id));
  return tour;
}

export default function App() {
  const { destinations, packages, loading } = useAppData();

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '150px', fontSize: '24px' }}>
        در حال بارگذاری...
      </div>
    );
  }

  // صفحه اصلی
  const HomePage = () => (
    <>
      <Header />
      <hr />
      <div className="container">
        <section className="services">
          {destinations.map(dest => (
            <DestinationCard key={dest.id} img={dest.img} title={dest.title} />
          ))}
        </section>

        <div className="popular">
          <h3 className="head_list">Popular Deals</h3>
          <a href="#" className="see_all"><u>See All</u></a>
        </div>

        <section className="services">
          <div className="list">
            {packages.map(pkg => (
              <PackageCard
                key={pkg.id}
                id={pkg.id}
                img={pkg.img}
                title={pkg.title}
                date={pkg.date}
                oldprice={pkg.oldprice}
                price={pkg.price}
                rating={pkg.rating}
                badge={pkg.badge}
                offer={pkg.offer}
              />
            ))}
          </div>
        </section>

        <div className="popular">
          <h3 className="head_list">Popular Cities</h3>
          <a href="#" className="see_all"><u>See All</u></a>
        </div>
        <CityGrid />
      </div>

      <BlogPreview />
      <TagList />
      <Footer />
    </>
  );

  // صفحه جزئیات تور (حالا واقعی و زیبا)
  const PackageDetailPage = () => {
    const { id } = useParams();           // آی‌دی از آدرس
    const tour = usePackage(id);          // استفاده از Custom Hook

    if (!tour) {
      return (
        <div style={{ padding: '50px', textAlign: 'center' }}>
          <h1>تور پیدا نشد!</h1>
          <a href="/" style={{ color: '#0066ff' }}>← برگشت به صفحه اصلی</a>
        </div>
      );
    }

    return (
      <div style={{ padding: '50px', maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '20px' }}>{tour.title}</h1>
        
        <img 
          src={tour.img} 
          alt={tour.title} 
          style={{ width: '100%', maxWidth: '800px', borderRadius: '12px', marginBottom: '20px' }} 
        />

        <div style={{ fontSize: '18px', lineHeight: '1.8' }}>
          <p><strong>تاریخ:</strong> {tour.date}</p>
          
          <p style={{ fontSize: '28px', color: '#e74c3c', fontWeight: 'bold' }}>
            قیمت: {tour.price} تومان
          </p>
          
          {tour.oldprice && (
            <p style={{ color: '#999' }}>
              <del>قیمت قبلی: {tour.oldprice} تومان</del>
            </p>
          )}
          
          <p><strong>امتیاز:</strong> {tour.rating} ⭐</p>
          
          <div style={{ margin: '20px 0' }}>
            {tour.badge && (
              <span style={{ background: '#ff4500', color: 'white', padding: '8px 16px', borderRadius: '20px', marginRight: '10px' }}>
                {tour.badge}
              </span>
            )}
            {tour.offer && (
              <span style={{ background: '#28a745', color: 'white', padding: '8px 16px', borderRadius: '20px' }}>
                {tour.offer}
              </span>
            )}
          </div>
        </div>

        <br />
        <a href="/" style={{ fontSize: '18px', color: '#0066ff' }}>
          ← برگشت به صفحه اصلی
        </a>
      </div>
    );
  };

  // صفحه 404
  const NotFoundPage = () => (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '48px', color: '#e74c3c' }}>404</h1>
      <p style={{ fontSize: '24px' }}>صفحه مورد نظر یافت نشد!</p>
      <a href="/" style={{ color: '#0066ff' }}>برگشت به صفحه اصلی</a>
    </div>
  );

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/package/:id" element={<PackageDetailPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}