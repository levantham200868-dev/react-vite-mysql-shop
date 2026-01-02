import { useEffect, useState } from "react"
import "./App.css"

import aoThun from "./assets/tải xuống.jpg"
import quanJean from "./assets/4.jpg"
import giay from "./assets/3.jpg"

type Product = {
  id: number
  name: string
  price: number
}

type CartItem = {
  id: number
  name: string
  price: number
  quantity: number
}

const images: any = {
  "Áo thun": aoThun,
  "Quần jean": quanJean,
  "Giày sneaker": giay
}

export default function App() {
  const [page, setPage] = useState<"home" | "cart">("home")
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    fetch("http://localhost:3001/api/products")
      .then(res => res.json())
      .then(setProducts)
  }, [])

  const loadCart = () => {
    fetch("http://localhost:3001/api/cart")
      .then(res => res.json())
      .then(setCart)
  }

  const addToCart = async (product: Product) => {
    await fetch("http://localhost:3001/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ product, quantity: 1 })
    })
    alert("Đã thêm vào giỏ")
  }

  // ✅ THANH TOÁN
  const checkout = async () => {
    await fetch("http://localhost:3001/api/cart", {
      method: "DELETE"
    })
    alert("Thanh toán thành công")
    setCart([])
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <>
      <div className="header">🛒 Shop Basic</div>

      <div className="nav">
        <button onClick={() => setPage("home")}>🏠 Trang chủ</button>
        <button
          onClick={() => {
            setPage("cart")
            loadCart()
          }}
        >
          🛒 Giỏ hàng
        </button>
      </div>

      <div className="container">
        {/* ===== TRANG CỬA HÀNG ===== */}
        {page === "home" && (
          <>
            <div className="title">CỬA HÀNG</div>
            <div className="subtitle">
              Danh sách sản phẩm
            </div>

            <div className="product-grid">
              {products.map(p => (
                <div className="card" key={p.id}>
                  <img src={images[p.name]} />
                  <h3>{p.name}</h3>
                  <div className="price">
                    {p.price.toLocaleString()} đ
                  </div>
                  <button onClick={() => addToCart(p)}>
                    Thêm vào giỏ
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ===== TRANG GIỎ HÀNG / THANH TOÁN ===== */}
        {page === "cart" && (
          <div className="cart-wrapper">
            <div className="cart-box">
              <h2>TRANG THANH TOÁN</h2>

              {cart.length === 0 && <p>Giỏ hàng trống</p>}

              {cart.map(c => (
                <div className="cart-item" key={c.id}>
<span>
                    {c.name} x {c.quantity}
                  </span>
                  <span>
                    {(c.price * c.quantity).toLocaleString()} đ
                  </span>
                </div>
              ))}

              {cart.length > 0 && (
                <>
                  <div className="cart-total">
                    Tổng thanh toán: {total.toLocaleString()} đ
                  </div>

                  <button
                    className="checkout-btn"
                    onClick={checkout}
                  >
                    Thanh toán
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
