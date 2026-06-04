import Footer from "./footer";
import { Grids } from "./grids";
import { Main } from "./main";

export function Carousel() {
  return (
    <section className="mt-2">
      <div id="carouselExample" className="carousel slide cursor-pointer" data-bs-ride="carousel" data-bs-interval="2000">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="../public/slide-1.webp" className="d-block w-100" alt="First slide" />
          </div>
          <div className="carousel-item">
            <img src="../public/slide-2.webp" className="d-block w-100" alt="Second slide" />
          </div>
          <div className="carousel-item">
            <img src="../public/slide-3.webp" className="d-block w-100" alt="Third slide" />
          </div>
          <div className="carousel-item">
            <img src="../public/slide-4.webp" className="d-block w-100" alt="Fourth slide" />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" ></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
      <Grids />
      <Main />
      <Footer />
    </section>
  )
}