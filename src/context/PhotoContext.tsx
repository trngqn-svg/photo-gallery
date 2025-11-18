import { createContext, useState } from "react";

export const PhotoContext = createContext<any>(null);

export function PhotoProvider({ children }: any) {
  const [photos, setPhotos] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [end, setEnd] = useState(false);
  const [scrollPos, setScrollPos] = useState(0);

  return (
    <PhotoContext.Provider value={{ 
      photos, setPhotos, 
      page, setPage, 
      end, setEnd,
      scrollPos, setScrollPos }}>
      {children}
    </PhotoContext.Provider>
  );
}
