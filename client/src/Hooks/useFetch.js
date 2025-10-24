import { useState, useEffect } from 'react';

export const useFetch = (url) => { 
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [data, setData] = useState(null);
 

    const fetchData = async () => {
     
      try {
        const resp = await fetch(url);

        if (!resp.ok) {
          setIsError(true);
          setIsLoading(false);
          return;
        }
        // change to response
        const response = await resp.json();
        setData(response);
      } catch (error) {
          setIsError(true);
          const response = await resp.json();
          setData(response);
          console.log(response.error);
      }
      // hide loading
      setIsLoading(false);
    };

    // invoke fetch data
    fetchData();
    return { isLoading, isError, data };
}

