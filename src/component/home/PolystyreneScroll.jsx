
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 180;
const MAX_CONCURRENT_LOADS = 6;

export default function PolystyreneScroll() {
    const sectionRef = useRef(null);
    const canvasRef = useRef(null);

    useLayoutEffect(() => {
        const section = sectionRef.current;
        const canvas = canvasRef.current;

        if (!section || !canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const images = [];

        let currentFrame = 0;
        let targetFrame = 0;
        let destroyed = false;
        let trigger = null;

        function drawFrame(index) {
            if (destroyed) return;

            const img = images[index];

            if (!img || !img.complete || !img.naturalWidth) return;

            const width = canvas.clientWidth;
            const height = canvas.clientHeight;

            if (!width || !height) return;

            ctx.clearRect(0, 0, width, height);

            const imageRatio = img.naturalWidth / img.naturalHeight;
            const canvasRatio = width / height;

            let drawWidth;
            let drawHeight;

            if (imageRatio > canvasRatio) {
                drawHeight = height;
                drawWidth = height * imageRatio;
            } else {
                drawWidth = width;
                drawHeight = width / imageRatio;
            }

            const x = (width - drawWidth) / 2;
            const y = (height - drawHeight) / 2;

            ctx.drawImage(img, x, y, drawWidth, drawHeight);
        }

        function resizeCanvas() {
            if (destroyed) return;

            const rect = canvas.getBoundingClientRect();

            const width = Math.round(rect.width);
            const height = Math.round(rect.height);

            if (!width || !height) return;

            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";

            drawFrame(currentFrame);
        }

        function loadFrame(index) {
            return new Promise((resolve) => {
                const img = new Image();

                const frameNumber = String(index + 1).padStart(3, "0");

                img.decoding = "async";

                img.onload = () => {
                    if (destroyed) {
                        resolve();
                        return;
                    }

                    images[index] = img;

                    // Draw immediately if this is the requested frame
                    if (index === targetFrame) {
                        currentFrame = index;
                        drawFrame(index);
                    }

                    resolve();
                };

                img.onerror = () => {
                    console.warn(`Failed to load frame ${frameNumber}`);
                    resolve();
                };

                img.src = `/frames2-webp/ezgif-frame-${frameNumber}.webp`;
            });
        }

        async function preloadFrames() {
            let nextIndex = 1;

            async function worker() {
                while (!destroyed) {
                    const index = nextIndex++;

                    if (index >= FRAME_COUNT) break;

                    await loadFrame(index);
                }
            }

            await Promise.all(
                Array.from(
                    { length: MAX_CONCURRENT_LOADS },
                    () => worker()
                )
            );
        }

        async function initialize() {
            // Load first frame before initializing scroll
            await loadFrame(0);

            if (destroyed) return;

            resizeCanvas();

            trigger = ScrollTrigger.create({
                trigger: section,
                start: "top top",
                end: "bottom bottom",
                scrub: true,

                onUpdate: (self) => {
                    const frame = Math.min(
                        FRAME_COUNT - 1,
                        Math.floor(self.progress * (FRAME_COUNT - 1))
                    );

                    targetFrame = frame;

                    if (images[frame]) {
                        currentFrame = frame;
                        drawFrame(frame);
                    }
                },
            });

            // Load remaining frames with limited concurrency
            preloadFrames();

            ScrollTrigger.refresh();
        }

        window.addEventListener("resize", resizeCanvas);

        initialize();

        return () => {
            destroyed = true;

            window.removeEventListener("resize", resizeCanvas);

            if (trigger) {
                trigger.kill();
            }
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative h-[350svh] w-full bg-white md:h-[580vh]"
        >
            <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 z-10 block h-full w-full"
                />
            </div>
        </section>
    );
}
