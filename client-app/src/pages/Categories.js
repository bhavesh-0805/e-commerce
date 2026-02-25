import Layout from "../components/Layouts/Layout";
import "../styles/Categories.css";

function Categories() {
  return (
    <Layout title="Categories">
      <div className="category-container">
        {/* HEADER */}
        <div className="category-header">
          <h1>Product Categories</h1>
          <p>Browse products by category</p>
        </div>

        {/* CATEGORY GRID */}
        <div className="category-grid">
          {/* SAMPLE CATEGORY CARDS */}
          <div className="category-card">
            <h4>Electronics</h4>
            <p>Mobiles, laptops, gadgets</p>
          </div>

          <div className="category-card">
            <h4>Fashion</h4>
            <p>Clothing, shoes & accessories</p>
          </div>

          <div className="category-card">
            <h4>Home & Kitchen</h4>
            <p>Furniture, decor & appliances</p>
          </div>

          <div className="category-card">
            <h4>Books</h4>
            <p>Educational & novels</p>
          </div>

          <div className="category-card">
            <h4>Sports</h4>
            <p>Fitness & outdoor items</p>
          </div>

          <div className="category-card">
            <h4>Beauty</h4>
            <p>Cosmetics & personal care</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Categories;