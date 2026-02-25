import React from "react";
import { NavLink, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../context/auth";
import{GiShoppingBag} from 'react-icons/gi';
import { useCart } from "../../context/cart";
import { Badge } from "antd";


const Header=()=>
{
  const [auth,setAuth]=useAuth();
  const [cart, setCart] = useCart();

  const handleLogout = () => {
    setAuth({
      ...auth,
      user: null,
      token: "",
    });
    localStorage.removeItem("auth");
    toast.success("Logout Successfully");
  };
    return (
    <>


      <nav className="navbar navbar-expand-sm bg-dark navbar-dark">
        <div className="container-fluid">
          <Link to='/' className="navbar-brand" ><GiShoppingBag/>ECOMMRECE APP</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#collapsibleNavbar">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse ms-auto" id="collapsibleNavbar">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink to="/" className="nav-link">HOME</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/contactus" className="nav-link">ContactUs</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/aboutus" className="nav-link">Aboutus</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/category" className="nav-link">category</NavLink>
              </li>

              {!auth?.user ? (
                      <>
                        <li className="nav-item">
                          <NavLink to="/register" className="nav-link">
                            Register
                          </NavLink>
                        </li>
                        <li className="nav-item">
                          <NavLink to="/login" className="nav-link">
                            Login
                          </NavLink>
                        </li>
                      </>
                    ) : (
                      <>
                        <li className="nav-item dropdown">
                          <NavLink
                            className="nav-link dropdown-toggle"
                            href="#"
                            role="button"
                            data-bs-toggle="dropdown"
                            style={{ border: "none"}}
                          >
                            {auth?.user?.name}
                          </NavLink>
                          <ul className="dropdown-menu">
                            <li>
                              <NavLink to={`/dashboard/${
                                  auth?.user?.role === 1 ? "admin" : "user"
                              }`}
                              className="dropdown-item"
                            >
                              Dashboard
                            </NavLink>
                            </li>
                            <li>
                              <NavLink
                                onClick={handleLogout}
                                to="/login"
                                className="dropdown-item"
                              >
                                Logout
                              </NavLink>
                            </li>
                          </ul>
                        </li>
                      </>
                    )}

                    <li className="nav-item">
                      <Badge count={cart?.length} showZero>
                        <NavLink to="/cart" className="nav-link">Cart</NavLink>
                      </Badge>
                    </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;