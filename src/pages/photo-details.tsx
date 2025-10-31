import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { BASE_URL } from "../constants/base-url";
import type { Photo } from "../type/photo";

const PhotoDetails = () => {
    const params = useParams();
    const [photo, setPhoto] = useState<Photo | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPhotoInfo();
    }, []);

    const fetchPhotoInfo = async () => {
        try {
            const photoInfo = await axios.get(`${BASE_URL}/id/${params.id}/info`);
            console.log(photoInfo);
            setPhoto({
                id: photoInfo.data.id,
                author: photoInfo.data.author,
                height: photoInfo.data.height,
                width: photoInfo.data.width,
                url: photoInfo.data.download_url,
            });
            setLoading(false);
        }
        catch (e) {
            if (axios.isAxiosError(e)) {
                console.log(e.message);
            }
        }
    }

    if (loading) {
        return <div className="text-3xl font-bold text-center">Loading...</div>;
    }

    if (!photo) {
        return <div className="text-3xl font-bold text-center text-red-500">Error while fetching photo details</div>;
    }

    return (
        <div className="flex flex-col lg:mx-10 mb-2">
            <img src={photo.url} className="mb-1" />
            <div className="lg:text-xl"><span className="font-bold">Title:</span> I don't see any title, so here is the placeholder "Kyrie, Fons Bonitatis"</div>
            <div className="lg:text-xl"><span className="font-bold">Author:</span> {photo.author}</div>
            <div className="lg:text-xl"><span className="font-bold">Description:</span> I don't see any description, so here is the placeholder "Kyrie, Ignis Divine, Eleison"</div>
            <div className="lg:text-xl"><span className="font-bold">Size:</span> {photo.width} x {photo.height}</div>
            <div className="lg:text-xl"><span className="font-bold">Download URL:</span> <a className="text-blue-600 underline font-bold" href={photo.url}>{photo.url}</a></div>
        </div>
    );
};

export default PhotoDetails;