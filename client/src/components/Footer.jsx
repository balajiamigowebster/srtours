import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Html, ensureCss } from '../pages/Page.jsx';

const SEO_LINKS = [
  { to: '/tours-and-travels', label: 'Tours and Travels' },
  { to: '/tour-packages', label: 'Tour Packages' },
  { to: '/one-day-tour-packages', label: 'One Day Tour Packages' },
  { to: '/best-travels-in-chennai', label: 'Best Travels in Chennai' },
  { to: '/car-rental-in-chennai', label: 'Car Rental in Chennai' },
  { to: '/car-rental-in-keelkattalai', label: 'Travels & Car Rental in Keelkattalai' },
  { to: '/car-rental-in-kovilambakkam', label: 'Travels & Car Rental in Kovilambakkam' },
  { to: '/car-rental-in-velachery', label: 'Travels & Car Rental in Velachery' },
  { to: '/car-rental-in-perumbakkam', label: 'Travels & Car Rental in Perumbakkam' },
  { to: '/car-rental-in-sholinganallur', label: 'Travels & Car Rental in Sholinganallur' },
  { to: '/car-rental-in-thoraipakkam', label: 'Travels & Car Rental in Thoraipakkam' },
  { to: '/car-rental-in-guindy', label: 'Travels & Car Rental in Guindy' },
  { to: '/outstation-cab-service-chennai', label: 'Outstation Cab Service Chennai' },
  { to: '/chennai-tour-packages', label: 'Chennai Tour Packages' },
  { to: '/chennai-city-tour', label: 'Chennai City Tour' },
  { to: '/2-days-trip-from-chennai-by-car', label: '2 Days Trip from Chennai by Car' },
  { to: '/south-india-tour-packages', label: 'South India Tour Packages' },
  { to: '/tamil-nadu-tour-packages', label: 'Tamil Nadu Tour Packages' },
  { to: '/family-tour-packages-in-india', label: 'Family Tour Packages in India' },
  { to: '/weekend-getaway-packages', label: 'Weekend Getaway Packages' },
  { to: '/holiday-packages', label: 'Holiday Packages' },
  { to: '/budget-travel-packages', label: 'Budget Travel Packages' },
  { to: '/travel-agency-in-india', label: 'Travel Agency in India' },
  { to: '/best-travel-agency', label: 'Best Travel Agency' },
  { to: '/travel-agency-near-me', label: 'Travel Agency Near Me' },
  { to: '/car-rental-near-me', label: 'Car Rental Near Me' },
  { to: '/travels-near-me', label: 'Travels Near Me' },
  { to: '/cab-service-near-me', label: 'Cab Service Near Me' },
  { to: '/tempo-traveller-near-me', label: 'Tempo Traveller Near Me' },
  { to: '/innova-crysta-rental-near-me', label: 'Innova Crysta Rental Near Me' },
  { to: '/rameswaram-tour-packages', label: 'Rameswaram Tour Packages' },
  { to: '/chennai-to-rameswaram-tour', label: 'Chennai to Rameswaram Tour' },
  { to: '/chennai-to-tirupati-tour-package', label: 'Chennai to Tirupati Tour Package' },
  { to: '/chennai-to-kanyakumari-tour', label: 'Chennai to Kanyakumari Tour' },
  { to: '/temple-tour-packages-from-chennai', label: 'Temple Tour Packages from Chennai' },
  { to: '/mahabalipuram-tour-package-from-chennai', label: 'Mahabalipuram Tour Package from Chennai' },
  { to: '/one-day-tour-packages-from-chennai', label: 'One Day Tour Packages from Chennai' },
  { to: '/travels-in-chennai', label: 'Travels in Chennai' },
  { to: '/travels-near-chennai-airport', label: 'Travels near Chennai Airport' },
  { to: '/travels-in-chrompet', label: 'Travels in Chrompet' },
  { to: '/travels-in-pallavaram', label: 'Travels in Pallavaram' },
  { to: '/travels-in-perungalathur', label: 'Travels in Perungalathur' },
  { to: '/travels-in-vandalur', label: 'Travels in Vandalur' },
  { to: '/travels-in-alandur', label: 'Travels in Alandur' },
  { to: '/travels-in-broadway', label: 'Travels in Broadway' },
  { to: '/travels-in-madipakkam', label: 'Travels in Madipakkam' },
  { to: '/travels-in-pallikaranai', label: 'Travels in Pallikaranai' },
  { to: '/travels-in-medavakkam', label: 'Travels in Medavakkam' },
  { to: '/travels-in-tambaram', label: 'Travels in Tambaram' },
  { to: '/travels-in-chitlapakkam', label: 'Travels in Chitlapakkam' },
  { to: '/travels-in-irumbuliyur', label: 'Travels in Irumbuliyur' },
  { to: '/travels-in-guduvanchery', label: 'Travels in Guduvanchery' },
  { to: '/travels-in-mudichoor', label: 'Travels in Mudichoor' },
  { to: '/travels-in-selaiyur', label: 'Travels in Selaiyur' },
  { to: '/travels-in-nanganallur', label: 'Travels in Nanganallur' },
  { to: '/travels-in-anna-nagar', label: 'Travels in Anna Nagar' },
  { to: '/travels-in-adyar', label: 'Travels in Adyar' },
  { to: '/travels-in-adambakkam', label: 'Travels in Adambakkam' },
  { to: '/car-travels-in-avadi', label: 'Car Travels in Avadi' },
  { to: '/best-travels-in-chennai-rental-guide', label: 'Best Travels in Chennai Guide' },
];

export default function Footer({ layout }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    ensureCss(layout.css).then(() => setReady(true));
  }, [layout]);
  if (!ready) return null;
  return (
    <>
      <section className="srt-seo-strip" aria-label="Popular Chennai Travel Services and Areas">
        <div className="srt-wrap">
          <h3>Popular Service &amp; Service Areas in Chennai</h3>
          <div className="srt-seo-links">
            {SEO_LINKS.map((l) => (
              <Link key={l.to} to={l.to}>{l.label}</Link>
            ))}
          </div>
        </div>
      </section>
      <Html html={layout.footerHtml} className="orig-footer" />
    </>
  );
}
