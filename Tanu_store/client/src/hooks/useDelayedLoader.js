import { useEffect, useState } from 'react';

/**
 * Only triggers the mini-game overlay when actual loading takes longer than thresholdMs (default 2000ms).
 * Never artificially delays loading and hides immediately once isLoading becomes false.
 */
export const useDelayedLoader = (isLoading, thresholdMs = 2000) => {
  const [showGameOverlay, setShowGameOverlay] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setShowGameOverlay(false);
      return;
    }
    const timer = setTimeout(() => {
      setShowGameOverlay(true);
    }, thresholdMs);

    return () => clearTimeout(timer);
  }, [isLoading, thresholdMs]);

  return showGameOverlay;
};
