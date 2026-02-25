import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Checkbox, Radio } from "antd";
import { Price } from "../components/Prices";
import { useCart } from "../context/cart";
import axios from "axios";
import toast from "react-hot-toast";
import Layout from "./../components/Layouts/Layout";
import { AiOutlineReload } from "react-icons/ai";
import "../styles/HomePage.css";
import { useCallback } from "react";

const HomePage = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useCart();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [checked, setChecked] = useState([]);
  const [radio, setRadio] = useState([]);

  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  /* ==============================
     GET CATEGORIES
  ============================== */
  const getAllCategory = async () => {
    try {
      const { data } = await axios.get("/api/v1/category/get-category");
      if (data?.success) setCategories(data.category);
    } catch (error) {
      console.log(error);
    }
  };

  /* ==============================
     GET TOTAL PRODUCT COUNT
  ============================== */
  const getTotal = async () => {
    try {
      const { data } = await axios.get("/api/v1/product/product-count");
      setTotal(data.total);
    } catch (error) {
      console.log(error);
    }
  };

  /* ==============================
     GET PRODUCTS (PAGE 1)
  ============================== */
  const getAllProducts = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `/api/v1/product/product-list/1`
      );
      setProducts(data.products);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  /* ==============================
     LOAD MORE PRODUCTS
  ============================== */
const loadMore = useCallback(async () => {
  try {
    setLoading(true);
    const { data } = await axios.get(
      `/api/v1/product/product-list/${page}`
    );
    setProducts(prev => [...prev, ...data.products]);
    setLoading(false);
  } catch (error) {
    setLoading(false);
    console.log(error);
  }
}, [page]);

  /* ==============================
     FILTER PRODUCTS
  ============================== */
  const filterProduct = useCallback(async () => {
  try {
    setLoading(true);
    const { data } = await axios.post(
      "/api/v1/product/product-filters",
      { checked, radio }
    );
    setProducts(data.products);
    setLoading(false);
  } catch (error) {
    setLoading(false);
    console.log(error);
  }
}, [checked, radio]);

  /* ==============================
     HANDLE CATEGORY FILTER
  ============================== */
  const handleFilter = (value, id) => {
    let all = [...checked];
    value ? all.push(id) : (all = all.filter(c => c !== id));
    setChecked(all);
  };

  /* ==============================
     INITIAL LOAD
  ============================== */
  useEffect(() => {
    getAllCategory();
    getAllProducts();
    getTotal();
  }, []);

  /* ==============================
     LOAD MORE EFFECT
  ============================== */
  useEffect(() => {
    if (page === 1) return;
    loadMore();
  }, [page, loadMore]);

  /* ==============================
     FILTER EFFECT
  ============================== */
  useEffect(() => {
    setPage(1);
    if (checked.length || radio.length) {
      filterProduct();
    } else {
      getAllProducts();
    }
  }, [checked, radio, filterProduct]);

  return (
    <Layout title="All Products - Best Offers">

      <div className="container-fluid mt-4">
        <div className="row">

          {/* FILTER SECTION */}
          <div className="col-md-3">
            <div className="filter-box">
              <h5>Filter by Category</h5>
              {categories.map(c => (
                <Checkbox
                  key={c._id}
                  onChange={e => handleFilter(e.target.checked, c._id)}
                >
                  {c.name}
                </Checkbox>
              ))}

              <hr />

              <h5>Filter by Price</h5>
              <Radio.Group onChange={e => setRadio(e.target.value)}>
                {Price.map(p => (
                  <Radio key={p._id} value={p.array}>
                    {p.name}
                  </Radio>
                ))}
              </Radio.Group>

              <button
                className="btn btn-outline-danger w-100 mt-3"
                onClick={() => window.location.reload()}
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* PRODUCTS SECTION */}
          <div className="col-md-9">
            <h3 className="text-center mb-4">All Products</h3>

            <div className="row g-4">
              {products.map(p => (
                <div className="col-lg-4 col-md-6" key={p._id}>
                  <div className="product-card">
                    <img
                      src={`/api/v1/product/product-photo/${p._id}`}
                      alt={p.name}
                      className="product-img"
                    />

                    <div className="product-body">
                      <h6 className="product-title">{p.name}</h6>
                      <p className="product-desc">
                        {p.description.substring(0, 60)}...
                      </p>

                      <div className="price">
                        ${p.price.toLocaleString()}
                      </div>

                      <div className="btn-group w-100 mt-2">
                        <button
                          className="btn btn-outline-primary"
                          onClick={() => navigate(`/product/${p.slug}`)}
                        >
                          Details
                        </button>
                        <button
                          className="btn btn-dark"
                          onClick={() => {
                            setCart([...cart, p]);
                            localStorage.setItem(
                              "cart",
                              JSON.stringify([...cart, p])
                            );
                            toast.success("Added to cart");
                          }}
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* LOAD MORE BUTTON */}
            {!checked.length && !radio.length && products.length < total && (
              <div className="text-center mt-4">
                <button
                  className="btn btn-primary"
                  onClick={() => setPage(page + 1)}
                >
                  {loading ? "Loading..." : <>Load More <AiOutlineReload /></>}
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </Layout>
  );
};

export default HomePage;