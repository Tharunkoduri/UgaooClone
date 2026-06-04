import { useState, useEffect } from "react";
import axios from "axios";
import { Header } from "./header"
import Footer from "./footer";
import { useOutletContext } from "react-router-dom";

export function XlPlants() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useOutletContext();
  
  useEffect(() => {
    axios.get("http://localhost:3000/products")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div className="cointainer-fluid">
      <img src="https://www.ugaoo.com/cdn/shop/collections/category_banners-09_7efb6f86-5f9b-433b-81a8-f21073ee587e.webp" width={1520} height={248} />
      <div className="container mt-5">
        <div className="row g-4">
          {products.map(product => (
            <div className="col-md-3" key={product.id}>
              <div className="card h-100">
                <img src={product.image} height="250" />
                <div className="card-body text-center">
                  <h5>{product.title}</h5>
                  <button className="btn bg-primary-subtle mx-1">{product.description.desc1}</button>
                  <button className="btn bg-success-subtle">{product.description.desc2}</button>
                  <p>₹{product.price}</p>
                  <button className="btn btn-success w-100" onClick={() => addToCart(product)}> Add To Cart </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

