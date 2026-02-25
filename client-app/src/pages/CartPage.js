import Layout from "./../components/Layouts/Layout.js";
import { useState, useEffect, useRef, useCallback } from "react";
import { useCart } from "../context/cart";
import { useAuth } from "../context/auth";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import "../styles/CartPage.css";

function CartPage() {
  const [auth] = useAuth();
  const [cart, setCart] = useCart();
  const [clientToken, setClientToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [dropInReady, setDropInReady] = useState(false);
  const [braintreeLoaded, setBraintreeLoaded] = useState(false);

  const dropinInstanceRef = useRef(null);
  const dropinContainerRef = useRef(null);
  const navigate = useNavigate();

  /* ==============================
     TOTAL PRICE
  ============================== */
  const totalPrice = () => {
    let total = 0;
    cart?.forEach((item) => {
      total += Number(item.price) || 0;
    });
    return total.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });
  };

  /* ==============================
     REMOVE ITEM
  ============================== */
  const removeCartItem = (pid) => {
    try {
      const updatedCart = cart.filter((item) => item._id !== pid);
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      toast.success("Item removed from cart");
    } catch (error) {
      toast.error("Failed to remove item");
    }
  };

  /* ==============================
     GET BRAINTREE TOKEN
  ============================== */
  const getToken = async () => {
    try {
      const { data } = await axios.get("/api/v1/product/braintree/token");
      setClientToken(data?.clientToken || data?.token || "");
    } catch (error) {
      toast.error("Failed to initialize payment system");
    }
  };

  /* ==============================
     LOAD BRAINTREE SDK
  ============================== */
  useEffect(() => {
    if (window.braintree) {
      setBraintreeLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.src =
      "https://js.braintreegateway.com/web/dropin/1.33.4/js/dropin.min.js";
    script.async = true;

    script.onload = () => setBraintreeLoaded(true);
    script.onerror = () => toast.error("Failed to load payment system");

    document.head.appendChild(script);
  }, []);

  /* ==============================
     FETCH TOKEN WHEN LOGGED IN
  ============================== */
  useEffect(() => {
    if (auth?.token) getToken();
  }, [auth?.token]);

  /* ==============================
     INIT BRAINTREE (CARDS ONLY)
  ============================== */
  const initializeBraintreeCardsOnly = useCallback(async () => {
    try {
      if (dropinInstanceRef.current) {
        await dropinInstanceRef.current.teardown();
        dropinInstanceRef.current = null;
      }

      if (!dropinContainerRef.current) return;

      dropinContainerRef.current.innerHTML = "";

      const instance = await window.braintree.dropin.create({
        authorization: clientToken,
        container: dropinContainerRef.current,
        paypal: false,
        googlePay: false,
        applePay: false,
        venmo: false,
      });

      dropinInstanceRef.current = instance;
      setDropInReady(true);
    } catch (error) {
      toast.error("Failed to initialize payment system");
      setDropInReady(false);
    }
  }, [clientToken]);

  /* ==============================
     INIT EFFECT
  ============================== */
  useEffect(() => {
    if (
      braintreeLoaded &&
      clientToken &&
      cart?.length &&
      auth?.token &&
      auth?.user
    ) {
      initializeBraintreeCardsOnly();
    }

    return () => {
      if (dropinInstanceRef.current) {
        dropinInstanceRef.current.teardown();
        dropinInstanceRef.current = null;
      }
    };
  }, [
    braintreeLoaded,
    clientToken,
    cart?.length,
    auth?.token,
    auth?.user,
    initializeBraintreeCardsOnly,
  ]);

  /* ==============================
     HANDLE PAYMENT
  ============================== */
  const handlePayment = async () => {
    if (!dropinInstanceRef.current) {
      toast.error("Payment system not ready");
      return;
    }

    try {
      setLoading(true);

      const { nonce } =
        await dropinInstanceRef.current.requestPaymentMethod();

      const { data } = await axios.post(
        "/api/v1/product/braintree/payment",
        { nonce, cart }
      );

      if (data?.success) {
        localStorage.removeItem("cart");
        setCart([]);
        toast.success("Payment successful");
        navigate("/dashboard/user/orders");
      } else {
        toast.error("Payment failed");
      }
    } catch (error) {
      toast.error("Payment processing failed");
    } finally {
      setLoading(false);
    }
  };

  /* ==============================
     UI
  ============================== */
  return (
    <Layout title="Your Cart">
      <div className="cart-page">
        <div className="cart-header">
          <h1>{auth?.user ? `Hello, ${auth.user.name}` : "Hello Guest"}</h1>
          <p>
            {cart.length
              ? `You have ${cart.length} item(s) in your cart`
              : "Your cart is empty"}
          </p>
        </div>

        <div className="container-fluid">
          <div className="row">

            {/* CART ITEMS */}
            <div className="col-lg-7">
              {cart.length ? (
                cart.map((p) => (
                  <div className="cart-item-card" key={p._id}>
                    <img
                      src={`/api/v1/product/product-photo/${p._id}`}
                      className="cart-item-img"
                      alt={p.name}
                    />
                    <div className="cart-item-info">
                      <h5>{p.name}</h5>
                      <p>{p.description?.substring(0, 60)}...</p>
                      <strong>
                        {(Number(p.price) || 0).toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                        })}
                      </strong>
                    </div>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => removeCartItem(p._id)}
                    >
                      Remove
                    </button>
                  </div>
                ))
              ) : (
                <div className="empty-cart">Your cart is empty</div>
              )}
            </div>

            {/* SUMMARY */}
            <div className="col-lg-5">
              <div className="cart-summary-card">
                <h3>Order Summary</h3>
                <hr />
                <h4>Total: {totalPrice()}</h4>

                {auth?.user?.address ? (
                  <div className="address-box">
                    <p>{auth.user.address}</p>
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => navigate("/dashboard/user/profile")}
                    >
                      Update Address
                    </button>
                  </div>
                ) : (
                  <button
                    className="btn btn-warning w-100"
                    onClick={() =>
                      auth?.token
                        ? navigate("/dashboard/user/profile")
                        : navigate("/login", { state: "/cart" })
                    }
                  >
                    Login / Add Address
                  </button>
                )}

                {clientToken && auth?.token && cart.length ? (
                  <>
                    <div
                      ref={dropinContainerRef}
                      className="payment-box"
                    />
                    <button
                      className="btn btn-primary w-100 mt-3"
                      onClick={handlePayment}
                      disabled={
                        loading || !dropInReady || !auth?.user?.address
                      }
                    >
                      {loading ? "Processing..." : "Place Order"}
                    </button>
                  </>
                ) : (
                  <p className="text-muted mt-3">
                    Add items & login to enable checkout
                  </p>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </Layout>
  );
}

export default CartPage;