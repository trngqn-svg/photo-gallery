import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchPhotoById } from "../api/picsum";
import LoadingSpinner from "../components/LoadingSpinner";

export default function PhotoDetail() {
  const { id } = useParams();
  const [photo, setPhoto] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPhotoById(id!)
      .then((data) => {
        setPhoto(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container py-4">
      <Link to="/photos" className="btn btn-secondary mb-3">
        ← Back to Gallery
      </Link>

      <img
        src={photo.download_url}
        alt={photo.author}
        className="img-fluid my-3"
      />

      <p><strong>Author:</strong> {photo.author}</p>
      <p><strong>Title:</strong> No title</p>
      <p><strong>Description:</strong> No description available.</p>
    </div>
  );
}
