import { useEffect, useRef, useState } from "react";

/**
 * useAsyncData
 * Generic hook for the "call a service function, track loading/
 * error/data" pattern used across every page. Works identically
 * whether the service function resolves static data or a real
 * fetch() call — components never need to know which.
 *
 * @param {() => Promise<any>} fetcher
 * @param {Array} deps
 */
export function useAsyncData(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    setError(null);

    fetcherRef
      .current()
      .then((result) => {
        if (isMounted) setData(result);
      })
      .catch((err) => {
        if (isMounted) setError(err);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, isLoading, error };
}
