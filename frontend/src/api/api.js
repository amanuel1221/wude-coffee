const API_URL =
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api";

const api = async (endpoint, options = {}) => {
    const {
        method = "GET",
        body,
        headers = {},
    } = options;

    const isFormData =
        body instanceof FormData;

    const requestHeaders = {
        ...headers,
    };

    if (!isFormData && body !== undefined) {
        requestHeaders["Content-Type"] =
            "application/json";
    }

    const response = await fetch(
        `${API_URL}${endpoint}`,
        {
            method,
            credentials: "include",
            headers: requestHeaders,
            body: isFormData
                ? body
                : body !== undefined
                    ? JSON.stringify(body)
                    : undefined,
        }
    );

    let data;

    try {
        data = await response.json();
    } catch (error) {
        data = {
            success: false,
            message: "Invalid server response",
        };
    }

    if (!response.ok) {
        const error = new Error(
            data.message || "Request failed"
        );

        error.status = response.status;
        error.data = data;

        throw error;
    }

    return data;
};

export default api;