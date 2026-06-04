
export function CartItems({
  cart,
  showCart,
  setShowCart,
  removeFromCart
}) {
  return (
    <div>
      {showCart && (
        <div>
          <div
            className="position-fixed top-0 start-0 w-100 h-100 bg-dark"
            style={{ opacity: 0.4, zIndex: 1040 }}
            onClick={() => setShowCart(false)} >
          </div>
          <div
            className="position-fixed top-0 end-0 bg-white shadow p-3"
            style={{
              width: "380px",
              height: "100vh",
              zIndex: 1050,
              overflowY: "auto"
            }}>
            <div className="d-flex justify-content-between mb-3">
              <h5>Cart</h5>
              <button className="btn-close" onClick={() => setShowCart(false)}></button>
            </div>

            {cart.length === 0 ? (
              <p>No Items In Cart</p>
            ) : (
              cart.map((item, index) => (
                <div key={index} className="d-flex gap-3 border-bottom pb-3 mb-3">
                  <img src={item.image} width="70" height="70" />

                  <div className="flex-grow-1">
                    <h6>{item.title}</h6>
                    <p>₹{item.price}</p>
                    <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(index)}>Delete</button>
                  </div>
                </div>
              ))
            )}
            <button className="btn btn-success w-100 align-bottom">Place order</button>
          </div>
        </div>
      )}
    </div>
  );
}