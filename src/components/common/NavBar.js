import { useContext } from "react";
import { Links } from "react-router-dom";
import { cartContext} from '../../Context/cartContext'
export const NavBar = () => {
    const {cart} = useContext(cartContext);
    return<nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="Container">
            <a className="navbar-brand"href="#">NavBar</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav">
            <li className="nav-items">
                <Link className="nav-link active" aria-current="page" to='/'>Home</Link>
                </li>
                <li className="nav-items">
                    <Link className="nav-link" to='/products'>products</Link>
                </li>
                 <li className="nav-item">
          <Link className="nav-link" to="/services">Services </Link>
        </li>
           <li className="nav-item">
          <Link className="nav-link" to="/contact">Contact Us</Link>
        </li>
           <li className="nav-item">
          <Link className="nav-link" to="/about">About Us</Link>
        </li>
           <li className="nav-item">
          <Link className="nav-link" to="/contact">Contact Us</Link>
        </li>
        </ul>

        </div>
        <Link to="/cart"> Cart {cart.length>0 && cart.length}</Link>

        </div>
    </nav>;
}