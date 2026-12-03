import { useState } from "react";
import { login } from "../services/authService";
import { useNavigate } from "react-router-dom";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const data = await login({
                username,
                password,
            });

            alert(data.message);
            navigate("/");

            console.log(data);

        } catch {

            alert("Usuário ou senha inválidos.");

        }

    }

    return (

        <div className="login-page">

            <h1>Login</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Usuário"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">
                    Entrar
                </button>

            </form>

        </div>

    );

}

export default Login;