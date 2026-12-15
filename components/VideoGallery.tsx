"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X, Play } from "lucide-react";
import styles from "../app/page.module.css";

interface Video {
    videoId: string;
    title: string;
}

interface GalleryProps {
    orientation: Video;
    semesters: { term: string; videos: Video[] }[];
    special: Video[];
}

export function VideoGallery({ orientation, semesters, special }: GalleryProps) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [selected, setSelected] = useState<Video | null>(null);

    useEffect(() => {
        if (selected) dialog.current?.showModal();
    }, [selected]);

    function preview(video: Video) {
        const featured = video === orientation;
        return (
            <button
                key={video.videoId}
                type="button"
                className={featured ? styles.orientation : styles.videoCard}
                aria-label={`${video.title} 재생`}
                aria-haspopup="dialog"
                onClick={event => {
                    event.currentTarget.focus({ preventScroll: true });
                    setSelected(video);
                }}
            >
                <span className={styles.videoPreview}>
                    <Image
                        src={`https://img.youtube.com/vi/${video.videoId}/maxresdefault.jpg`}
                        alt=""
                        width={1280}
                        height={720}
                        unoptimized
                        loading={featured ? "eager" : "lazy"}
                        onError={({ currentTarget: image }) => {
                            if (image.src.endsWith("/maxresdefault.jpg")) {
                                image.src = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;
                            }
                        }}
                    />
                    <Play aria-hidden="true" fill="currentColor" />
                </span>
                {featured ? (
                    <span className={styles.orientationInfo}>
                        <span>오리엔테이션</span>
                        <strong>{video.title}</strong>
                        <span><Play size={16} fill="currentColor" aria-hidden="true" /> OT 시청하기</span>
                    </span>
                ) : <strong>{video.title}</strong>}
            </button>
        );
    }

    return (
        <div className={styles.gallery}>
            {preview(orientation)}
            <section>
                <h2>정규 수업</h2>
                {semesters.map(({ term, videos }) => (
                    <div key={term}>
                        <h3>{term}</h3>
                        <div className={styles.videoGrid}>{videos.map(preview)}</div>
                    </div>
                ))}
            </section>
            <section>
                <h2>특강</h2>
                <div className={styles.specialGrid}>{special.map(preview)}</div>
            </section>
            <dialog
                ref={dialog}
                className={styles.videoDialog}
                aria-label={selected?.title}
                onClose={() => setSelected(null)}
                onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
            >
                <div>
                    <strong>{selected?.title}</strong>
                    <button type="button" onClick={() => dialog.current?.close()} aria-label="닫기"><X /></button>
                </div>
                {selected && (
                    <iframe
                        src={`https://www.youtube.com/embed/${selected.videoId}?autoplay=1`}
                        title={selected.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                )}
            </dialog>
        </div>
    );
}
