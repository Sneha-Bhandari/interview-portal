import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const usePostData = () => {
  const [load, setLoading] = useState(false);
  const [err, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const post = (url, payload, reset) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      axios
        .post(`${API_BASE_URL}/${url}/`, payload, {
          headers: {
            "Content-Type": "application/json",
          },
        })
        .then((res) => {
          setResponse(res.data);
          toast.success("Data added successfully!");
          if (reset) {
            setTimeout(() => {
              reset();
            }, 200);
          }
        })
        .catch((err) => {
          console.error("Axios POST error:", err);
          toast.error(err.response?.data?.message || "Failed to submit data");
          setError(err);
        })
        .finally(() => {
          setTimeout(() => {
            setLoading(false);
          }, 200);
        });
    } catch (err) {
      console.error("Unexpected POST error:", err);
      toast.error("An unexpected error occurred");
      setError(err);
      setLoading(false);
    }
  };

  return { post, load, err, response };
};

export default usePostData;