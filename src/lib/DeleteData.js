import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const useDeleteData = () => {
  const [load, setLoading] = useState(false);
  const [err, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const remove = (url, reset) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      axios
        .delete(`${API_BASE_URL}/${url}/`, {
          headers: {
            "Content-Type": "application/json",
          },
        })
        .then((res) => {
          setResponse(res.data);
          toast.success("Data deleted successfully!");
          if (reset) {
            setTimeout(() => {
              reset();
            }, 200);
          }
        })
        .catch((err) => {
          console.error("Axios DELETE error:", err);
          toast.error(err.response?.data?.message || "Failed to delete data");
          setError(err);
        })
        .finally(() => {
          setTimeout(() => {
            setLoading(false);
          }, 200);
        });
    } catch (err) {
      console.error("Unexpected DELETE error:", err);
      toast.error("An unexpected error occurred");
      setError(err);
      setLoading(false);
    }
  };

  return { remove, load, err, response };
};

export default useDeleteData;