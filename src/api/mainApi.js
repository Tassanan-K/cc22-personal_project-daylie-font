import axios from "axios";

export const mainApi = axios.create({
    baseURL: "http://localhost:3002/api",
    headers: {
        'Content-Type': 'application/json'
    }
})