import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const usePatchData = () => {
  const [load, setLoading] = useState(false);
  const [err, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const patch = (url, payload, reset) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      axios
        .patch(`${API_BASE_URL}/${url}/`, payload, {
          headers: {
            "Content-Type": "application/json",
          },
        })
        .then((res) => {
          setResponse(res.data);
          toast.success("Data updated successfully!");
          if (reset) {
            setTimeout(() => {
              reset();
            }, 200);
          }
        })
        .catch((err) => {
          console.error("Axios PATCH error:", err);
          toast.error(err.response?.data?.message || "Failed to update data");
          setError(err);
        })
        .finally(() => {
          setTimeout(() => {
            setLoading(false);
          }, 200);
        });
    } catch (err) {
      console.error("Unexpected PATCH error:", err);
      toast.error("An unexpected error occurred");
      setError(err);
      setLoading(false);
    }
  };

  return { patch, load, err, response };
};

export default usePatchData;