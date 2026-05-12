import { useState, useEffect } from 'react';

export function useImagePreloader(imageUrls: string[]) {
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let isMounted = true;
    let loadedCount = 0;
    
    if (!imageUrls || imageUrls.length === 0) {
      setImagesLoaded(true);
      return;
    }

    const loadImages = async () => {
      const promises = imageUrls.map((url) => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.src = url;
          img.onload = () => {
            loadedCount++;
            setProgress((loadedCount / imageUrls.length) * 100);
            resolve(img);
          };
          img.onerror = reject;
        });
      });

      try {
        await Promise.all(promises);
        if (isMounted) setImagesLoaded(true);
      } catch (err) {
        console.error("Failed to preload images", err);
        // Continue even if some fail
        if (isMounted) setImagesLoaded(true); 
      }
    };

    loadImages();

    return () => {
      isMounted = false;
    };
  }, [imageUrls]);

  return { imagesLoaded, progress };
}
