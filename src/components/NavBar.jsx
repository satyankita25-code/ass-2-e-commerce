import { NavLink } from "react-router-dom";

const Navbar = () => {
  const { cart } = useCart();

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

    return (
        <header className="navbar">
            <div>
                <NavLink>
                    MINI-SHOP
                </NavLink>

                <nav>
                    <NavLink to="/">
                    Home
                    </NavLink>

                    <NavLink to="/">
                    Shop
                    </NavLink>
                </nav>

                <nav>
                    <NavLink to="login">
                        <h3>LogIn</h3>
                    </NavLink>
                    <NavLink to="/cart">
                    Cart
                    </NavLink>
                </nav>
            </div>
        </header>
    )
}
export default Navbar;