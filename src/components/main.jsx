import BlogsSection from "./BlogsSection";
import OverlaySlider1 from "./OverlaySlider-1";
import OverlaySlider2 from "./OverlaySlider-2";
import OverlaySlider3 from "./OverlaySlider-3";
import OverlaySlider4 from "./OverlaySlider-4";

export function Main() {
  return (
    <div>
      <OverlaySlider1 />
      <OverlaySlider2 />
      <OverlaySlider3 />
      <OverlaySlider4 />
      <BlogsSection />
      <div className="mt-4 text-success text-center fw-bold fs-4">
        About Ugaoo
      </div>
      <div className="mt-2 text-center">
        Ugaoo is India's No.1 online plant store and gardening products destination, trusted by millions of plant lovers. Shop a wide range of indoor plants, flowering plants, succulents, and air-purifying greens delivered right to your doorstep. We also offer a complete range of gardening products, including premium seeds, organic fertilizers, stylish planters, and essential gardening tools to help your garden thrive. Whether you're a beginner or a seasoned gardener, Ugaoo has everything you need to grow. Start your plant journey with Ugaoo - where every leaf begins a new story.
      </div>
      <div className="d-flex   justify-content-between align-items-center mt-4" >
        <span className="mx-5">
          <img src="https://www.ugaoo.com/cdn/shop/files/Asset21x-100.webp" width={100} />
          <div className="mt-2 fw-bold">14-days Replacement</div>
        </span>
        <span>
          <img src="https://www.ugaoo.com/cdn/shop/files/Asset31x-100.webp" width={100} />
          <div className="mt-2 fw-bold">Expert Care Guidance</div>
        </span>
        <span className="mx-5">
          <img src="https://www.ugaoo.com/cdn/shop/files/Asset41x-100.webp" width={100} />
          <div className="mt-2 fw-bold">Plant Parents Trust Us</div>
        </span>
      </div>
    </div>
  )
}