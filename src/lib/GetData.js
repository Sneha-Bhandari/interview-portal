// import { useEffect, useState, useCallback } from "react";
// import axios from "axios";

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// const useGetData = (url) => {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const fetchData = useCallback(() => {
//     if (!url) return;

//     setLoading(true);
//     setError(null);
//     setData(null);

//     try {
//       axios
//         .get(`${API_BASE_URL}/${url}/`)
//         .then((response) => {
//           setData(response.data);
//         })
//         .catch((err) => {
//           console.error("Axios GET error:", err);
//           setError(err);
//         })
//         .finally(() => {
//           setLoading(false);
//         });
//     } catch (err) {
//       console.error("Unexpected error in GET request:", err);
//       setError(err);
//       setLoading(false);
//     }
//   }, [url]);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   return { data, loading, error, refetch: fetchData };
// };

// export default useGetData;

import { useEffect, useState, useCallback } from "react";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const useGetData = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(() => {
    if (!url) return;

    setLoading(true);
    setError(null);
    setData(null);

    try {
      axios
        .get(`${API_BASE_URL}/${url}/`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })
        .then((response) => {
          setData(response.data);
        })
        .catch((err) => {
          console.error("Axios GET error:", err);
          setError(err);
        })
        .finally(() => {
          setLoading(false);
        });
    } catch (err) {
      console.error("Unexpected error in GET request:", err);
      setError(err);
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
};

export default useGetData;
