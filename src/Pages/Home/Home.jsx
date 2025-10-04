import React, { useState, useEffect } from 'react';
import Header from '../../Components/Header/Header';
import Navbar from '../../Components/Navbar/Navbar';
import Login from '../../Components/Login/Login';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleLoginClick = () => setShowLogin(true);
  const handleLoginClose = () => setShowLogin(false);

  // Hero slider images
  const heroImages = [
    'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&h=600&fit=crop'
  ];

  const mostSearchedCars = [
    { name: 'Tesla Model 3', image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop' },
    { name: 'BMW X5', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop' },
    { name: 'Mercedes C-Class', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop' },
    { name: 'Audi A4', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop' }
  ];

  const electricCars = [
    { name: 'Tesla Model Y', image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=400&h=300&fit=crop' },
    { name: 'Rivian R1T', image: 'https://images.unsplash.com/photo-1625231334168-35067f8853ed?w=400&h=300&fit=crop' },
    { name: 'Porsche Taycan', image: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=400&h=300&fit=crop' },
    { name: 'Lucid Air', image: 'https://images.unsplash.com/photo-1622353472066-98e2d4bf5e44?w=400&h=300&fit=crop' }
  ];

  const upcomingCars = [
    { name: 'Tesla Cybertruck', image: '/Assets/teslacybertruck.jpg' },
    { name: 'BMW iX', image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=400&h=300&fit=crop' },
    { name: 'Mercedes EQS', image: '/Assets/eqs.jpg' },
    { name: 'Audi e-tron GT', image: '/Assets/audi etron.jpg' }
  ];

  const carBrands = [
    { name: 'Tesla', logo: '/Assets/tesla.png' },
    { name: 'BMW', logo: '/Assets/bmw.jpg' },
    { name: 'Mercedes', logo: '/Assets/mercedes.jpg' },
    { name: 'Audi', logo: '/Assets/audi.png' },
    { name: 'Toyota', logo: '/Assets/toyota.png' },
    { name: 'Honda', logo: '/Assets/honda.jpg' },
    { name: 'Ford', logo: '/Assets/ford.jpg' },
    { name: 'Chevrolet', logo: '/Assets/chevrolet.png' }
  ];

  // Auto slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  return (
    <>
      <div className="home">
        <Header />
        <Navbar onLoginClick={handleLoginClick} />

        {/* Main Content */}
        <main className="home-main-content">
          <div className="home-content-container">
            <h1>Welcome to AutoHub</h1>
            <p>Your premier destination for automobiles. Browse through our extensive collection of vehicles.</p>
          </div>
        </main>

        {/* Login Modal */}
        {showLogin && <Login onClose={handleLoginClose} />}

        {/* Hero Slider */}
        <div className="hero-slider">
          {heroImages.map((image, index) => (
            <div key={index} className={`hero-slide ${index === currentSlide ? 'active' : ''}`}>
              <img src={image} alt={`Slide ${index + 1}`} />
            </div>
          ))}

          <button onClick={prevSlide} className="slider-btn prev-btn">
            <ChevronLeft className="icon" />
          </button>
          <button onClick={nextSlide} className="slider-btn next-btn">
            <ChevronRight className="icon" />
          </button>

          <div className="slide-indicators">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
              />
            ))}
          </div>
        </div>

        {/* Most Searched & Electric Cars Section */}
        <div className="cars-section">
          <div className="cars-grid">
            {mostSearchedCars.map((car, index) => (
              <div key={index} className="car-card">
                <img src={car.image} alt={car.name} />
                <div className="car-info">
                  <h3>{car.name}</h3>
                  <p className="badge most-searched">Most Searched</p>
                </div>
              </div>
            ))}
            {electricCars.map((car, index) => (
              <div key={index} className="car-card">
                <img src={car.image} alt={car.name} />
                <div className="car-info">
                  <h3>{car.name}</h3>
                  <p className="badge electric">Electric Vehicle</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Cars Section */}
        <div className="upcoming-section">
          <div className="container">
            <h2 className="section-title">Upcoming Cars</h2>
            <div className="upcoming-grid">
              {upcomingCars.map((car, index) => (
                <div key={index} className="car-card upcoming">
                  <img src={car.image} alt={car.name} />
                  <div className="car-info">
                    <h3>{car.name}</h3>
                    <p className="badge upcoming-badge">Coming Soon</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Car Brands Logo Section */}
        <div className="brands-section">
          <div className="container">
            <h2 className="section-title">Popular Brands</h2>
            <div className="brands-column">
              {carBrands.map((brand, index) => (
                <div key={index} className="brand-card">
                <div className="brand-logo">
  <img src={brand.logo} alt={brand.name} />
</div>

                  <span className="brand-name">{brand.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
