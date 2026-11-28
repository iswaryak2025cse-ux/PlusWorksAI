
import './App.css';

function App() {
  return (
    <>
      <header>
        <h2>Flipkart</h2>
        <nav>
          <span>Home</span>
          <span>Mobiles</span>
          <span>Fashion</span>
          <span>Electronics</span>
        </nav>
        <input type="text" placeholder="Search..." />
        <h3>🛒 Cart</h3>
      </header>

      <section className="banner">
        <h1>Big Savings. Better Living.</h1>
        <p>Shop Smart, Shop Easy!</p>
      </section>

      <h2 className="title">Top Deals</h2>

      <div className="products">
        <div className="card">
          <img src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400" />
          <h3>Vivo T3x 5G</h3>
          <p>₹14,999</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400" />
          <h3>boAt Earbuds</h3>
          <p>₹1,099</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" />
          <h3>Sports Shoes</h3>
          <p>₹899</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" />
          <h3>Smart Watch</h3>
          <p>₹2,499</p>
          <button>Add to Cart</button>
        </div>
      </div>
    </>
  );
}

export default App;
