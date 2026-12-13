"use client";

import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import styles from "./curriculum.module.css";

export function BookCover({ title, cover }: { title: string; cover: string }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const drag = useRef<{ id: number; x: number; y: number; width: number } | null>(null);
    const dragged = useRef(false);
    const [turn, setTurn] = useState(0);
    const [offset, setOffset] = useState<number | null>(null);
    const back = turn % 2 !== 0;
    const label = `${title} ${back ? "뒷표지" : "앞표지"}`;

    function start(event: PointerEvent<HTMLSpanElement>) {
        if (!event.isPrimary || event.button !== 0 || drag.current) return;
        const { pointerId: id, clientX: x, clientY: y, currentTarget } = event;
        currentTarget.setPointerCapture(id);
        dragged.current = false;
        drag.current = { id, x, y, width: currentTarget.offsetWidth };
    }

    function move(event: PointerEvent<HTMLSpanElement>) {
        const origin = drag.current;
        if (!origin || event.pointerId !== origin.id) return;
        const dx = event.clientX - origin.x;
        if (!dragged.current) {
            const dy = event.clientY - origin.y;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
            dragged.current = true;
            if (Math.abs(dy) > Math.abs(dx)) {
                drag.current = null;
                return;
            }
        }
        setOffset(dx / origin.width);
    }

    function finish(event: PointerEvent<HTMLSpanElement>) {
        const origin = drag.current;
        if (!origin || event.pointerId !== origin.id) return;
        if (event.type === "pointerup" && dragged.current) {
            setTurn(turn + Math.round((event.clientX - origin.x) / origin.width));
        }
        drag.current = null;
        setOffset(null);
    }

    const artwork = (
        <span className={styles.stage} onPointerDown={start} onPointerMove={move}
            onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}>
            <span className={styles.artwork} data-dragging={offset !== null}
                style={{ transform: `perspective(800cqw) rotateY(calc(${(turn + (offset ?? 0)) * 180}deg + var(--tilt)))` }}>
                <Image src={`/books/${cover}.webp`} alt="" width={1000} height={1415} />
                <Image src={`/books/${cover}-back.webp`} alt="" width={1000} height={1415} />
                <span className={styles.spine} style={{ backgroundImage: `url(/books/${cover}.webp)` }} />
            </span>
        </span>
    );
    const sides = (
        <>
            <div role="group" aria-label={`${title} 표지 선택`} className={styles.sides}>
                <button type="button" aria-pressed={!back} onClick={() => back && setTurn(turn - 1)}>앞표지</button>
                <button type="button" aria-pressed={back} onClick={() => !back && setTurn(turn + 1)}>뒷표지</button>
            </div>
        </>
    );

    return (
        <div className={styles.cover}>
            <button type="button" className={styles.zoom} aria-label={`${label} 크게 보기`}
                aria-haspopup="dialog" onClick={event => {
                    if (!event.detail || !dragged.current) dialog.current?.showModal();
                }}>
                {artwork}
                <ZoomIn aria-hidden="true" />
            </button>
            {sides}
            <dialog ref={dialog} className={styles.viewer} aria-label={`${title} 표지 크게 보기`}
                onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
                <div className={styles.toolbar}>
                    <strong>{label}</strong>
                    <button type="button" aria-label="닫기" onClick={() => dialog.current?.close()}>
                        <X aria-hidden="true" />
                    </button>
                </div>
                {artwork}
                {sides}
            </dialog>
        </div>
    );
}
