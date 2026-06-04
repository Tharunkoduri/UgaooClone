import { useState } from "react";
import "../styles/OverlaySlider-1.css";

function OverlaySlider1() {
  const cards = [
    {
      img: "https://www.ugaoo.com/cdn/shop/files/P3.png"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/P1.webp"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/P5.png"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/P2.webp"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/P7.webp"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/P6_f4f225e8-1fc0-45a3-9f86-4ffdea5aa127.png"
    }
  ];

  const [start, setStart] = useState(0);

  const nextSlide = () => {
    if (start < cards.length - 3) {
      setStart(start + 1);
    }
  };

  const prevSlide = () => {
    if (start > 0) {
      setStart(start - 1);
    }
  };

  const visibleCards = cards.slice(start, start + 3);

  return (
    <div className="hero-section1">
      <img
        src="../public/Frame-1.webp"
        alt=""
        className="bg-image1" />
      <div className="overlay-wrapper1">
        <div
          className="slider-track1"
          style={{
            transform: `translateX(-${start * 38}%)`
          }}>
          {cards.map((item, i) => (
            <div className="slide-card1" key={i}>
              <div className="card custom-card2 border-0 shadow">
                <img src={item.img} className="card-img-top" alt="" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <button className="nav-btn1 prev-btn1 bi bi-chevron-left" onClick={prevSlide}></button>
      <button className="nav-btn1 next-btn1 bi bi-chevron-right" onClick={nextSlide}></button>
    </div>
  );
}

export default OverlaySlider1;
