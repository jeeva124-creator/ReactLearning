import { useEffect, useState } from "react";
import axios from "axios";
function useFetch(url) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchApi = async () => {
      try {
        // const response = await fetch(url);

        // if (!response.ok) {
        //   throw new Error("Data not found");
        // }

        // const data = await response.json();
        // setProducts(data);
        const response =await axios.get(url);
        setProducts(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchApi();
  }, [url]);

  return { products, error, isLoading,setProducts };
}

export default useFetch;
