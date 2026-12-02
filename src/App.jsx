import Header from "./components/Header.jsx";
import Content from "./components/Content.jsx";
import GoodsCard from "./components/GoodsCard.jsx";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Бездротові навушники",
    price: "1 999 грн",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2,
    name: "Смартгодинник",
    price: "2 499 грн",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3,
    name: "Спортивні кросівки",
    price: "2 899 грн",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4,
    name: "Міський рюкзак",
    price: "1 499 грн",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 5,
    name: "Цифрова камера",
    price: "18 999 грн",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 6,
    name: "Сонцезахисні окуляри",
    price: "899 грн",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85"
  }
];

function App() {
  return (
    <div className="page">
      <Header />
      <Content />

      <section className="goods-section">
        <h2>Галерея товарів</h2>
        <div className="goods-grid">
          {products.map((product) => (
            <GoodsCard
              key={product.id}
              image={product.image}
              name={product.name}
              price={product.price}
            />
          ))}
        </div>
      </section>

      <footer className="page-footer">
        Лабораторна робота №7 · React · ІМ-44
      </footer>
    </div>
  );
}

export default App;
