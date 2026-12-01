import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const usePatchData = () => {
  const [load, setLoading] = useState(false);
  const [err, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const patch = async (url, id, payload, reset) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const endpoint = `${API_BASE_URL.replace(/\/+$/, "")}/${url}/${id}`;

      console.log("PATCH API URL:", endpoint);
      console.log("PATCH Payload:", payload);

      const res = await axios.patch(endpoint, payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setResponse(res.data);
      toast.success("Data updated successfully!");

      if (reset) {
        reset();
      }

      return res.data;
    } catch (error) {
      console.error("Axios PATCH error:", error);
      toast.error(
        error.response?.data?.message || "Failed to update data"
      );
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { patch, load, err, response };
};

export default usePatchData;
