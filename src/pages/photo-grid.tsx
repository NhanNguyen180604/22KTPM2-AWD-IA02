import './../App.css';
import type { Photo } from '../type/photo';
import { useEffect, useState, useRef, useCallback } from 'react'
import PhotoHolder from '../components/photo-holder';
import { BASE_URL } from '../constants/base-url';
import axios from 'axios';

const PhotoGrid = () => {
    const perPage = 20;
    const photoWidth = 600;
    const photoHeight = 350;
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);
    const [photos, setPhotos] = useState<Photo[]>([]);
    const observer = useRef<IntersectionObserver | null>(null);
    const loadingRef = useRef(loading);

    // inifite scroll
    const scrollToEndCallback = useCallback((node: HTMLElement | null) => {
        if (loadingRef.current || !hasMore) {
            return;
        }

        if (observer.current) {
            observer.current.disconnect();
        }
        observer.current = new IntersectionObserver(handleIntersect);

        if (node) {
            observer.current.observe(node);
        }
    }, [loading]);

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
        if (entries[0].isIntersecting && !loadingRef.current) {
            setLoading(true);
            setPage(prevPage => prevPage + 1);
        }
    }

    const fetchPhotos = async () => {
        if (loadingRef.current || !hasMore) {
            return;
        }
        loadingRef.current = true;

        console.log(`Fetching page ${page}`);
        const newPhotos = [];
        try {
            const fetchPhotos = await axios.get(`${BASE_URL}/v2/list`, {
                params: {
                    page,
                    limit: perPage,
                }
            });
            newPhotos.push(...fetchPhotos.data);
        }
        catch (e) {
            if (axios.isAxiosError(e)) {
                console.log(e.message);
            }
        }

        var newPhotoObjects = newPhotos.map(newPhoto => {
            const urlWithoutSize = `${BASE_URL}/id/${newPhoto.id}`;
            const photo: Photo = {
                id: newPhoto.id,
                author: newPhoto.author,
                url: urlWithoutSize,
                width: newPhoto.width,
                height: newPhoto.height,
            };
            return photo;
        });

        setHasMore(newPhotoObjects.length > 0);
        setPhotos(prevPhotos => [...prevPhotos, ...newPhotoObjects])
        setLoading(false);
        loadingRef.current = false;
    }

    useEffect(() => {
        fetchPhotos();
    }, [page]);

    return (
        <div className='flex flex-col mx-2 lg:mx-5'>
            <div className='grid grid-cols-2 lg:grid-cols-4 gap-2 auto-rows-[1fr]'>
                {photos.map((photo, index) => {
                    if (index === photos.length - 1) {
                        return (
                            <div ref={scrollToEndCallback} key={index}>
                                <PhotoHolder id={photo.id}
                                    height={photoHeight}
                                    width={photoWidth}
                                    url={photo.url}
                                    author={photo.author}
                                    index={index + 1}
                                />
                            </div>
                        );
                    }
                    else {
                        return (
                            <div key={index}>
                                <PhotoHolder id={photo.id}
                                    height={photoHeight}
                                    width={photoWidth}
                                    url={photo.url}
                                    author={photo.author}
                                    index={index + 1}
                                />
                            </div>
                        );
                    }
                })}
            </div>
            {loading && <div className='text-center font-bold m-0.5 text-5xl'>Loading...</div>}
            {!hasMore && <div className='text-center font-bold m-0.5 text-5xl'>No more images</div>}
        </div>
    )
};

export default PhotoGrid;