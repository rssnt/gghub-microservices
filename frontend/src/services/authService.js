import api from "./backendApi";

export async function register(userData) {
    const response = await api.post("auth/register/", userData);
    return response.data;
}

export async function login(userData) {
    const response = await api.post("auth/login/", userData);

    localStorage.setItem(
        "user",
        JSON.stringify(response.data)
    );

    return response.data;
}

export function logout() {
    localStorage.removeItem("user");
}

export function getUser() {
    const user = localStorage.getItem("user");

    if (!user) {
        return null;
    }

    return JSON.parse(user);
}
