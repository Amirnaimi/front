import React from 'react';
import { Link } from 'react-router-dom';
import './PackageCard.css';

interface PackageCardProps {
  id: number | string;  // ← آی‌دی تور (عدد یا رشته)
  img: string;
  title: string;
  date: string;
  oldprice?: string | number;
  price: string | number;
  rating?: number;
  badge?: string;
  offer?: string;
}

export default function PackageCard({
  id,
  img,
  title,
  date,
  oldprice,
  price,
  rating,
  badge,
  offer,
}: PackageCardProps) {
  return (
    <div className="package-card">
      <Link to={`/package/${id}`} className="package-card-link">
        <div className="package-card-image-wrapper">
          <img src={img} alt={title} className="package-card-image" />

          {(badge || offer) && (
            <div className="package-card-badges">
              {badge && <span className="badge badge-primary">{badge}</span>}
              {offer && <span className="badge badge-offer">{offer}</span>}
            </div>
          )}
        </div>
      </Link>

      <div className="package-card-content">
        <h4 className="package-card-title">{title}</h4>

        {rating && (
          <div className="package-card-rating">
            <img
              src="/images/svg/star-svgrepo-com.svg"
              alt="ستاره"
              className="star-icon"
            />
            <span className="rating-score">
              {typeof rating === 'number' ? rating.toFixed(1) : rating}
            </span>
          </div>
        )}

        <div className="package-card-footer">
          <p className="package-card-date">{date}</p>

          <div className="package-card-price">
            {oldprice && (
              <del className="old-price">از {oldprice} تومان</del>
            )}
            <p className="current-price">{price} تومان</p>
          </div>
        </div>
      </div>
    </div>
  );
}