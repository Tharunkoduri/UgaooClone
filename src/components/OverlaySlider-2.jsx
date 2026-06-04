import { useState } from "react";
import "../styles/OverlaySlider-2.css"

function OverlaySlider2() {
  const cards = [
    {
      img: "https://www.ugaoo.com/cdn/shop/files/Mask_group-1.webp"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/Mask_group-3.webp"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/Mask_group-2.webp"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/Mask_group-4.webp"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/Mask_group.webp"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/P6_1.png"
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
    <div className="hero-section2 mt-4">
      <img
        src="../public/Frame-2.webp"
        alt=""
        className="bg-image2" />
      <div className="overlay-wrapper2">
        <div
          className="slider-track2"
          style={{
            transform: `translateX(-${start * 34}%)`
          }}>
          {cards.map((item, i) => (
            <div className="slide-card2" key={i}>
              <div className="card custom-card2 border-0 shadow">
                <img src={item.img} className="card-img-top" alt="" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <button className="nav-btn2 prev-btn2 bi bi-chevron-left" onClick={prevSlide}></button>
      <button className="nav-btn2 next-btn2 bi bi-chevron-right" onClick={nextSlide}></button>
    </div>
  );
}

export default OverlaySlider2;