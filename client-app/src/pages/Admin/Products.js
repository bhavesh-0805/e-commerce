import React, { useState, useEffect } from "react";
import AdminMenu from "../../components/Layouts/AdminMenu";
import Layout from "../../components/Layouts/Layout";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import "../../styles/AdminProducts.css";

const Products = () => {
  const [products, setProducts] = useState([]);

  const getAllProducts = async () => {
    try {
      const { data } = await axios.get("/api/v1/product/get-product");
      setProducts(data.products);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load products");
    }
  };

  useEffect(() => {
    getAllProducts();
  }, []);

  return (
    <Layout title="Admin - Products">
      <div className="container-fluid dashboard-container">
        <div className="row">
          {/* SIDEBAR */}
          <div className="col-md-3">
            <AdminMenu />
          </div>

          {/* PRODUCTS */}
          <div className="col-md-9">
            <h2 className="mb-4 text-center">All Products</h2>

            <div className="row g-4">
              {products.map((p) => (
                <div className="col-lg-4 col-md-6" key={p._id}>
                  <Link
                    to={`/dashboard/admin/product/${p.slug}`}
                    className="product-link"
                  >
                    <div className="admin-product-card">
                      <img
                        src={`/api/v1/product/product-photo/${p._id}`}
                        alt={p.name}
                        className="admin-product-img"
                      />

                      <div className="admin-product-body">
                        <h6 className="admin-product-title">{p.name}</h6>
                        <p className="admin-product-desc">
                          {p.description.substring(0, 60)}...
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Products;