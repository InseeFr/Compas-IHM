import Axios, { type AxiosRequestConfig } from "axios";

const axiosInstance = Axios.create({ baseURL: import.meta.env.VITE_TODOS_API_URL });

let accessToken: string | undefined;

// Appelé par PrivateRoute à chaque obtention / renouvellement du jeton
export const setAccessToken = (token: string | undefined): void => {
    accessToken = token;
};

axiosInstance.interceptors.request.use((config) => {
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
});

// NOTE: Meant to be used by orval generated client
export const fetch = <T>(config: AxiosRequestConfig, options?: AxiosRequestConfig): Promise<T> =>
    axiosInstance({
        ...config,
        ...options
    }).then(({ data }) => data);