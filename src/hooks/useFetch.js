import axios from "axios";
import { useState, useEffect } from "react";

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // funciones
  const cargaData = async () => {
    try {
      const response = await axios.get(url);
      setData(response.data.album);
    } catch (error) {
      console.error(error);
      if (error.response) {
        setError(true);
      } else if (error.request) {
        setError(true);
      }
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (url) {
      cargaData();
    }
    if (!url) {
      console.log("Falta url");
    }
  }, [url]);

  return { data, loading, error };
};
