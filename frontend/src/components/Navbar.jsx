import { Link, useNavigate } from "react-router-dom";
import { getUser, logout } from "../services/authService";

function Navbar() {

    const navigate = useNavigate();

    const user = getUser();

    function handleLogout() {

        logout();

        navigate("/");

        window.location.reload();

    }

    return (

        <header className="navbar">

            <div className="logo">
                <Link to="/">GGHub</Link>
            </div>

            <nav>

                <Link to="/">Home</Link>

                <Link to="/favorites">
                    Favoritos
                </Link>

                {user ? (

                    <>

                        <Link to="/profile">
                            Perfil
                        </Link>

                        <span>
                            Olá, {user.username}
                        </span>

                        <button onClick={handleLogout}>
                            Sair
                        </button>

                    </>

                ) : (

                    <>

                        <Link to="/login">
                            Login
                        </Link>

                        <Link to="/register">
                            Cadastro
                        </Link>

                    </>

                )}

            </nav>

        </header>

    );

}

export default Navbar;