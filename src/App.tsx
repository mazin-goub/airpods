import React, { useRef, useEffect, useState } from 'react';
import img1 from './assets/img1.png';
import img2 from './assets/img2.png';
import img3 from './assets/img3.png';
import img4 from './assets/img4.png';

interface CarouselItem {
  id: number;
  img: string;
  title: string;
  topic: string;
  description: string;
  detailTitle: string;
  detailDescription: string;
  specifications: Array<{ label: string; value: string }>;
}

const AirpodsCarousel: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [isDetailView, setIsDetailView] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const itemsData: CarouselItem[] = [
    {
      id: 1,
      img: img1,
      title: "PREMIUM DESIGN",
      topic: "AirPod Pro",
      description: "Experience crystal-clear audio with active noise cancellation and seamless connectivity for the modern lifestyle.",
      detailTitle: "AirPod Pro Max",
      detailDescription: "Premium wireless earbuds with advanced features for the ultimate listening experience. Immerse yourself in high-fidelity audio with spatial sound and adaptive EQ technology.",
      specifications: [
        { label: "Battery Life", value: "6 hours" },
        { label: "Charging Port", value: "Type-C" },
        { label: "Compatibility", value: "iOS & Android" },
        { label: "Bluetooth", value: "5.3" },
        { label: "Controls", value: "Touch & Voice" },
        { label: "Water Resistance", value: "IPX4" }
      ]
    },
    {
      id: 2,
      img: img2,
      title: "ULTRA COMFORT",
      topic: "AirPod Lite",
      description: "Lightweight design with all-day comfort and impressive sound quality for everyday use.",
      detailTitle: "AirPod Lite Edition",
      detailDescription: "Designed for comfort and convenience. These lightweight earbuds provide exceptional value without compromising on sound quality or features.",
      specifications: [
        { label: "Battery Life", value: "5 hours" },
        { label: "Charging Port", value: "Type-C" },
        { label: "Compatibility", value: "Universal" },
        { label: "Bluetooth", value: "5.2" },
        { label: "Controls", value: "Touch" },
        { label: "Weight", value: "4.2g each" }
      ]
    },
    {
      id: 3,
      img: img3,
      title: "PRO PERFORMANCE",
      topic: "AirPod Elite",
      description: "Professional-grade audio with enhanced bass and superior noise isolation technology.",
      detailTitle: "AirPod Elite Pro",
      detailDescription: "For the audiophile who demands perfection. Elite Pro delivers studio-quality sound with deep bass and crystal-clear highs in a wireless package.",
      specifications: [
        { label: "Battery Life", value: "8 hours" },
        { label: "Charging Port", value: "Wireless + Type-C" },
        { label: "Compatibility", value: "iOS & Android" },
        { label: "Bluetooth", value: "5.4" },
        { label: "Controls", value: "Touch & Gesture" },
        { label: "Case Battery", value: "24 hours" }
      ]
    },
    {
      id: 4,
      img: img4,
      title: "SPORTS EDITION",
      topic: "AirPod Active",
      description: "Secure-fit design with sweat resistance perfect for workouts and active lifestyle.",
      detailTitle: "AirPod Active Pro",
      detailDescription: "Engineered for athletes and fitness enthusiasts. Stay focused with secure-fit design, sweat resistance, and enhanced battery life for long training sessions.",
      specifications: [
        { label: "Battery Life", value: "7 hours" },
        { label: "Charging Port", value: "Type-C" },
        { label: "Compatibility", value: "iOS & Android" },
        { label: "Bluetooth", value: "5.3" },
        { label: "Controls", value: "Touch & Voice" },
        { label: "Sweat Proof", value: "IP67" }
      ]
    }
  ];

  const showSlider = (type: 'next' | 'prev') => {
    if (isDetailView) return;

    const nextButton = document.getElementById('next') as HTMLButtonElement;
    const prevButton = document.getElementById('prev') as HTMLButtonElement;
    const carousel = carouselRef.current;
    const listHTML = listRef.current;

    if (!nextButton || !prevButton || !carousel || !listHTML) return;

    nextButton.style.pointerEvents = 'none';
    prevButton.style.pointerEvents = 'none';

    carousel.classList.remove('next', 'prev');
    const items = listHTML.querySelectorAll('.item');

    if (type === 'next') {
      listHTML.appendChild(items[0]);
      carousel.classList.add('next');
      setCurrentIndex((prev) => (prev + 1) % itemsData.length);
    } else {
      listHTML.prepend(items[items.length - 1]);
      carousel.classList.add('prev');
      setCurrentIndex((prev) => (prev - 1 + itemsData.length) % itemsData.length);
    }

    setTimeout(() => {
      nextButton.style.pointerEvents = 'auto';
      prevButton.style.pointerEvents = 'auto';
    }, 2000);
  };

  const handleSeeMore = () => {
    setIsDetailView(true);
    if (carouselRef.current) {
      carouselRef.current.classList.remove('next', 'prev');
      carouselRef.current.classList.add('showDetail');
    }
  };

  const handleBack = () => {
    setIsDetailView(false);
    if (carouselRef.current) {
      carouselRef.current.classList.remove('showDetail');
    }
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        showSlider('prev');
        break;
      case 'ArrowRight':
        event.preventDefault();
        showSlider('next');
        break;
      case 'Escape':
        if (isDetailView) {
          event.preventDefault();
          handleBack();
        }
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDetailView]);

  return (
    <div className="airpods-app">
      <header>
        <div className="logo">
          ICOM
        </div>
        <nav>
          <a href="#home">Home</a>
          <a href="#info">Info</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <div className="carousel" ref={carouselRef}>
        <div className="list" ref={listRef}>
          {itemsData.map((item, index) => (
            <div className="item" key={item.id} data-index={index}>
              <div className="image-container">
                <img src={item.img} alt={item.topic} />
                <div className="image-glow"></div>
              </div>
              <div className="introduce">
                <div className="title">{item.title}</div>
                <div className="topic">{item.topic}</div>
                <div className="des">
                  {item.description}
                </div>
                <button className="seeMore" onClick={handleSeeMore}>
                  <span>SEE MORE</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
              <div className="detail" style={{ marginTop: '80px' }}>
                <div className="detail-header">
                  <div className="title">{item.detailTitle}</div>
                  <div className="price-tag">$199</div>
                </div>
                <div className="des">
                  {item.detailDescription}
                </div>
                <div className="specifications">
                  {item.specifications.map((spec, index) => (
                    <div className="spec-item" key={index}>
                      <div className="spec-label">{spec.label}</div>
                      <div className="spec-value">{spec.value}</div>
                    </div>
                  ))}
                </div>
                <div className="checkout">
                  <button className="add-to-cart">
                    <span>ADD TO CART</span>
                  </button>
                  <button className="checkout-btn">
                    <span>BUY NOW</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="progress-indicator">
          {itemsData.map((_, index) => (
            <div
              key={index}
              className={`progress-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => {
                // Optional: Add direct navigation to specific slide
                const direction = index > currentIndex ? 'next' : 'prev';
                const diff = Math.abs(index - currentIndex);
                for (let i = 0; i < diff; i++) {
                  setTimeout(() => showSlider(direction), i * 100);
                }
              }}
            ></div>
          ))}
        </div>

        <div className="arrows">
          <button id="prev" onClick={() => showSlider('prev')} aria-label="Previous" className="nav-arrow">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button id="next" onClick={() => showSlider('next')} aria-label="Next" className="nav-arrow">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button id="back" onClick={handleBack} className="back-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>BACK TO PRODUCTS</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AirpodsCarousel;