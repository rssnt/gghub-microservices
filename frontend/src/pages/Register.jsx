import { useState } from "react";
import { register } from "../services/authService";

function Register() {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const data = await register({
                username,
                email,
                password,
            });

            alert(data.message);

            setUsername("");
            setEmail("");
            setPassword("");

        } catch (error) {

            console.log(error.response);

            console.log(error.response.data);

            alert("Erro ao cadastrar usuário.");

        }

    }

    return (

        <div className="register-page">

            <h1>Cadastro</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Usuário"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="E-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">
                    Cadastrar
                </button>

            </form>

        </div>

    );

}

export default Register;