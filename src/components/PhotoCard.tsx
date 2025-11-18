import { Link } from "react-router-dom";

export default function PhotoCard({ photo }: any){
    return (
        <div className="card shadow-sm">
            <Link to={`/photos/${photo.id}`}>
                <img
                    src={`https://picsum.photos/id/${photo.id}/300/200`}
                    className="card-img-top"
                    alt={photo.author}
                />

                <div className="card-body">
                    <h6 className="card-title">{photo.author}</h6>
                </div>
            </Link>
        </div>
    );
};
