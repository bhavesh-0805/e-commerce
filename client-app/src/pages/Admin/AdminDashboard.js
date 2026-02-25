import React, { useEffect, useState } from "react";
import AdminMenu from "../../components/Layouts/AdminMenu";
import Layout from "../../components/Layouts/Layout";
import { useAuth } from "../../context/auth";
import axios from "axios";
import "../../styles/AdminDashboard.css";

const AdminDashboard = () => {
  const [auth] = useAuth();

  const [totalProducts, setTotalProducts] = useState(0);
  const [totalCategories, setTotalCategories] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);

  /* =============================
     FETCH TOTAL PRODUCTS
  ============================= */
  const getTotalProducts = async () => {
    try {
      const { data } = await axios.get(
        "/api/v1/product/product-count"
      );
      setTotalProducts(data?.total);
    } catch (error) {
      console.log(error);
    }
  };

  /* =============================
     FETCH TOTAL CATEGORIES
  ============================= */
  const getTotalCategories = async () => {
    try {
      const { data } = await axios.get(
        "/api/v1/category/get-category"
      );
      setTotalCategories(data?.category?.length);
    } catch (error) {
      console.log(error);
    }
  };

  /* =============================
     FETCH TOTAL ORDERS
  ============================= */
  const getTotalOrders = async () => {
    try {
      const { data } = await axios.get(
        "/api/v1/order/order-count"
      );
      setTotalOrders(data?.total);
    } catch (error) {
      console.log(error);
    }
  };

  /* =============================
     INITIAL LOAD
  ============================= */
  useEffect(() => {
    getTotalProducts();
    getTotalCategories();
    getTotalOrders();
  }, []);

  return (
    <Layout title="Admin Dashboard">
      <div className="container-fluid dashboard-container">
        <div className="row">

          {/* LEFT MENU */}
          <div className="col-md-3">
            <AdminMenu />
          </div>

          {/* RIGHT CONTENT */}
          <div className="col-md-9">
            <h2 className="mb-4">Admin Dashboard</h2>

            {/* ADMIN INFO */}
            <div className="card admin-info-card mb-4">
              <h4>Admin Information</h4>
              <p><strong>Name:</strong> {auth?.user?.name}</p>
              <p><strong>Email:</strong> {auth?.user?.email}</p>
              <p><strong>Phone:</strong> {auth?.user?.phone}</p>
            </div>

            {/* STATS */}
            <div className="row">
              <div className="col-md-4">
                <div className="stat-card">
                  <h5>Total Products</h5>
                  <p>{totalProducts}</p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="stat-card">
                  <h5>Total Categories</h5>
                  <p>{totalCategories}</p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="stat-card">
                  <h5>Total Orders</h5>
                  <p>{totalOrders}</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;