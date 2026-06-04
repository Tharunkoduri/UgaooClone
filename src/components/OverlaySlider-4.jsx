import "../styles/OverlaySlider-4.css"

function overlaySlider4() {
  const products = [
    {
      img: "https://www.ugaoo.com/cdn/shop/files/1_f8bf3a86-5620-4c23-aa3d-a5c5e4137675.webp"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/2_ece27039-1d4e-4f88-857c-e53c86968ecf.webp"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/3_566f6b08-0838-4969-a9c5-81e6dd21079e.webp"
    },
    {
      img: "https://www.ugaoo.com/cdn/shop/files/4_8ac5c73e-6b5c-4e3f-a2b6-ea07c9a1c80d.webp"
    },
  ];

  return (
    <div className="fertilizer-section mt-4">
      <img
        src="../public/Frame-4.webp"
        alt=""
        className="fertilizer-bg" />
      <div className="container product-wrapper">
        <div className="row g-3">
          {products.map((item, index) => (
            <div className="col-md-3" key={index}>
              <div className="card border-0 shadow custom-card">
                <img
                  src={item.img}
                  className="card-img-top"
                  alt="" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default overlaySlider4;