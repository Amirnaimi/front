import axios from 'axios';

const fakeDestinations = [
  { id: 1, img: "/images/italy.png", title: "Italy" },
  { id: 2, img: "/images/france.png", title: "France" },
  { id: 3, img: "/images/mexico.png", title: "Mexico" },
  { id: 4, img: "/images/morocco.png", title: "Morocco" }
];

const fakePackages = [
  { id: 1, img: "/images/popular 1.png", title: "Italy in 21 Days", date: "Jan 5 - 26", oldprice: "€1199", price: "€1199", rating: "4.65", badge: "Guest favorite" },
  { id: 2, img: "/images/popular 2.png", title: "Thailand Heaven", date: "Jan 5 - 12", oldprice: "€1199", price: "€1199", rating: "4.65" },
  { id: 3, img: "/images/popular 3.png", title: "Japan's Experience", date: "Jan 5 - 12", oldprice: "€1199", price: "€899", rating: "4.65", badge: "Guest favorite", offer: "30% Off" },
  { id: 4, img: "/images/popular 4.png", title: "Bali Paradise", date: "Jan 10 - 20", oldprice: "€1399", price: "€999", rating: "4.80" }
];

const api = {
  get: (url) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (url === '/destinations') resolve({ data: fakeDestinations });
        if (url === '/packages') resolve({ data: fakePackages });
      }, 800);
    });
  }
};

export default api;