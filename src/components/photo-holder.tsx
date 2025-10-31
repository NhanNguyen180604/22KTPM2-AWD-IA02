import { Link } from "react-router-dom";

type PhotoHolderProps = {
    id: string;
    url: string;
    width: number;
    height: number;
    author: string;
    index: number;
};

const PhotoHolder = (props: PhotoHolderProps) => {
    const completeUrl = `${props.url}/${props.width}/${props.height}`;
    return (
        <Link className="flex flex-col"
            to={`/photos/${props.id}`}>
            <img src={completeUrl} loading="lazy" className="rounded-xl rounded-b-none"/>
            <div className="flex justify-between">
                <div>Author: {props.author}</div>
                <div>#{props.index}</div>
            </div>
        </Link>
    )
};

export default PhotoHolder;