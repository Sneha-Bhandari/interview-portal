import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const useDeleteData = () => {
  const [load, setLoading] = useState(false);
  const [err, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const remove = async (url, id, reset) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      if (!API_BASE_URL) {
        throw new Error("VITE_API_BASE_URL is not defined. Check your .env file.");
      }

      const endpoint = `${API_BASE_URL.replace(/\/+$/, "")}/${url}/${id}`;

      console.log("DELETE API URL:", endpoint);

      const res = await axios.delete(endpoint, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setResponse(res.data);
      toast.success("Data deleted successfully!");

      if (reset) {
        reset();
      }

      return res.data;
    } catch (error) {
      console.error("Axios DELETE error:", error);

      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Failed to delete data"
      );

      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { remove, load, err, response };
};

export default useDeleteData;
