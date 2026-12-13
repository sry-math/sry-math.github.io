"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { X, Play, ChevronLeft, ChevronRight } from "lucide-react";
import styles from "../app/page.module.css";

interface Video {
    videoId: string;
    title: string;
}

function Player({ video }: { video: Video }) {
    return (
        <iframe
            className={styles.videoFrame}
            src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
        />
    );
}

export const VideoGallery = ({ videos }: { videos: Video[] }) => {
    const track = useRef<HTMLDivElement>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    const [active, setActive] = useState(0);
    const [inline, setInline] = useState<Video | null>(null);
    const [modal, setModal] = useState<Video | null>(null);
    const last = videos.length - 1;

    function goTo(index: number) {
        const el = track.current;
        if (!el || index < 0 || index > last) return;
        el.scrollTo({ left: index * el.clientWidth });
    }

    function play(video: Video) {
        if (window.matchMedia("(max-width: 768px)").matches) {
            setInline(null);
            setModal(video);
            dialog.current?.showModal();
        } else {
            setInline(video);
        }
    }

    return (
        <div className={styles.gallery}>
            <div
                ref={track}
                className={styles.carousel}
                onScroll={({ currentTarget: el }) => {
                    if (!el.clientWidth) return;
                    const index = Math.max(0, Math.min(last, Math.round(el.scrollLeft / el.clientWidth)));
                    setActive(index);
                    if (inline && inline !== videos[index]) setInline(null);
                }}
                onKeyDown={event => {
                    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                    event.preventDefault();
                    const index = active + (event.key === "ArrowLeft" ? -1 : 1);
                    goTo(index);
                    track.current?.children[index]?.querySelector("button")?.focus({ preventScroll: true });
                }}
            >
                {videos.map((video, i) => (
                    <div className={styles.carouselItem} key={video.videoId}>
                        {inline === video ? <Player video={video} /> : (
                            <button
                                type="button"
                                className={styles.videoPreview}
                                aria-label={`${video.title} 재생`}
                                tabIndex={i === active ? 0 : -1}
                                onClick={() => play(video)}
                            >
                                <Image
                                    src={`https://img.youtube.com/vi/${video.videoId}/maxresdefault.jpg`}
                                    alt=""
                                    width={1280}
                                    height={720}
                                    unoptimized
                                    onError={({ currentTarget: image }) => {
                                        if (image.src.endsWith("/maxresdefault.jpg")) {
                                            image.src = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;
                                        }
                                    }}
                                />
                                <Play aria-hidden="true" fill="currentColor" />
                            </button>
                        )}
                        <h4>{video.title}</h4>
                    </div>
                ))}
            </div>
            {last > 0 && (
                <div className={styles.galleryControls}>
                    <button type="button" className={styles.carouselArrow} onClick={() => goTo(active - 1)}
                        aria-label="이전 영상" disabled={active === 0}>
                        <ChevronLeft />
                    </button>
                    {videos.map((video, i) => (
                        <button
                            type="button"
                            className={styles.galleryDot}
                            key={video.videoId}
                            onClick={() => goTo(i)}
                            aria-label={`${i + 1}번째 영상으로 이동`}
                            aria-current={i === active ? "true" : undefined}
                        />
                    ))}
                    <button type="button" className={styles.carouselArrow} onClick={() => goTo(active + 1)}
                        aria-label="다음 영상" disabled={active === last}>
                        <ChevronRight />
                    </button>
                </div>
            )}
            <dialog ref={dialog} className={styles.videoDialog} aria-label={modal?.title}
                onClose={() => setModal(null)}
                onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
                <div>
                    <strong>{modal?.title}</strong>
                    <button type="button" onClick={() => dialog.current?.close()} aria-label="닫기"><X /></button>
                </div>
                {modal && <Player video={modal} />}
            </dialog>
        </div>
    );
};
