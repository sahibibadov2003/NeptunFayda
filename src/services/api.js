const baseUrl = import.meta.env.VITE_API_BASE_URL;
import i18n from "i18next";

const fetchInstance = async (url, options = {}, thunkApi) => {
  try {
    const response = await fetch(`${baseUrl}${url}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        "Accept-Language": i18n.language,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message);
    }
    const contentType = response.headers.get("content-type");
    if (options.returnSentData) {
      const data = await response.json();
      return [data, options.returnSentData];
    } else if (options.noTokenSearchMethod) {
      const data = await response.json();
      return { ...data, noTokenSearchMethod: true };
    } else if (options.isBlobRequest) {
      return response;
    } else if (contentType && contentType.includes("application/json")) {
      return await response.json();
    } else {
      return await response.text();
    }
  } catch (err) {
    if (err instanceof TypeError) {
      throw thunkApi.rejectWithValue("Xəta baş verdi");
    }
    throw thunkApi.rejectWithValue(err.message || "Xəta baş verdi");
  }
};

export default fetchInstance;
