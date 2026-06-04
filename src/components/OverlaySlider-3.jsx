import { useState } from "react";
import "../styles/OverlaySlider-3.css";

function OverlaySlider3() {
  const cards = [
    {
      img: "https://www.ugaoo.com/cdn/shop/files/P1_1b4c9169-7b10-4040-963a-66083a86d757.webp"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/2_4fa7d463-b5b5-4401-96ed-d8f45d99a330.webp"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/3_47433965-e2f0-492c-b350-9c2ddf8fb646.webp"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/4_cde6a085-c66f-492d-ae38-0f6efdaf0ad4.webp"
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
    <div className="hero-section3 mt-4">
      <img
        src="../public/Frame-3.webp"
        alt=""
        className="bg-image3" />
      <div className="overlay-wrapper3">
        <div
          className="slider-track3"
          style={{
            transform: `translateX(-${start * 38}%)`
          }}>
          {cards.map((item, i) => (
            <div className="slide-card3" key={i}>
              <div className="card custom-card3 border-0 shadow">
                <img src={item.img} className="card-img-top" alt="" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <button className="nav-btn3 prev-btn3 bi bi-chevron-left" onClick={prevSlide}></button>
      <button className="nav-btn3 next-btn3 bi bi-chevron-right" onClick={nextSlide}></button>
    </div>
  );
}
export default OverlaySlider3;