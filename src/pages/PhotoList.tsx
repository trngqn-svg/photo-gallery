import { useState, useEffect, useRef, useContext } from "react";
import { fetchPhotos } from "../api/picsum";
import PhotoCard from "../components/PhotoCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { PhotoContext } from "../context/PhotoContext";

export default function PhotoList(){
    const [loading, setLoading] = useState(false);
    const { photos, setPhotos, page, setPage, end, setEnd, scrollPos, setScrollPos } = useContext(PhotoContext);

    const loaderRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        window.scrollTo(0, scrollPos);
    }, []);

    function handleClick(){
        setScrollPos(window.scrollY);
    }

    useEffect(() => {
        loadPhotos();
    }, [page]);

    async function loadPhotos(){
        if (end) return;
        setLoading(true);

        try {
            const data = await fetchPhotos(page, 20);

            if (data.length == 0){
                setEnd(true);
            } else {
                setPhotos((prev: any) => {
                    const ids = new Set(prev.map((p: any) => p.id));
                    const unique = data.filter((p: any) => !ids.has(p.id));
                    
                    return [...prev, ...unique];
                });
            }
        } catch(err){
            console.error(err);
        }

        setLoading(false);
    }

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !loading && !end){
                    setPage((p: number) => (p + 1));
                }
            },
            { threshold: 1 }
        );

        if (loaderRef.current){
            observer.observe(loaderRef.current);
        }

        return () => observer.disconnect();
    }, [loading, end]);

    return (
        <div className="container py-4">
            <h2 className="mb-4">Lorem Picsum Gallery</h2>

            <div className="row g-3">
                {photos.map((photo: any) => (
                    <div 
                        key={photo.id} 
                        className="col-12 col-sm-6 col-md-4 col-lg-3"
                        onClick={() => handleClick()}>
                        <PhotoCard photo={photo} />
                    </div>
                ))}
            </div>

            <div ref={loaderRef}>{loading && <LoadingSpinner />}</div>

            {end && <p className="text-center mt-4">No more photos to load.</p>}
        </div>
    );
}