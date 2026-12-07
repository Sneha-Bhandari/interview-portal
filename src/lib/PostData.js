// import { useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// const usePostData = () => {
//   const [load, setLoading] = useState(false);
//   const [err, setError] = useState(null);
//   const [response, setResponse] = useState(null);

//   const post = async (url, payload, reset) => {
//     setLoading(true);
//     setError(null);
//     setResponse(null);

//     try {
//       // Remove extra slashes
//       const endpoint = `${API_BASE_URL.replace(/\/+$/, "")}/${url.replace(/^\/+|\/+$/g, "")}`;

//       console.log("POST API URL:", endpoint);
//       console.log("POST Payload:", payload);

//       const res = await axios.post(endpoint, payload, {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       });

//       setResponse(res.data);

//       toast.success("Data added successfully!");

//       if (reset) {
//         reset();
//       }

//       return res.data;

//     } catch (error) {
//       console.error("Axios POST error:", error);

//       toast.error(
//         error.response?.data?.message || "Failed to submit data"
//       );

//       setError(error);

//       throw error;

//     } finally {
//       setLoading(false);
//     }
//   };

//   return { post, load, err, response };
// };

// export default usePostData;



// usePostData.jsx
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const usePostData = () => {
  const [load, setLoading] = useState(false);
  const [err, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const post = async (url, payload, reset) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const endpoint = `${API_BASE_URL.replace(/\/+$/, "")}/${url.replace(/^\/+|\/+$/g, "")}`;

      const isFormData = payload instanceof FormData;

      console.log("POST API URL:", endpoint);
      console.log("POST Payload:", isFormData ? "[FormData]" : payload);

      const res = await axios.post(endpoint, payload, {
        headers: isFormData
          ? undefined                             
          : { "Content-Type": "application/json" },
      });

      setResponse(res.data);
      toast.success("Data added successfully!");

      if (reset) reset();

      return res.data;
    } catch (error) {
      console.error("Axios POST error:", error);
      toast.error(error.response?.data?.message || "Failed to submit data");
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { post, load, err, response };
};

export default usePostData;