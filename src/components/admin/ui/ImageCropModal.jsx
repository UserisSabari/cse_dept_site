'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

const ASPECT_PRESETS = [
    { label: '3:4 Portrait', value: 3 / 4 },
    { label: '4:5 Poster', value: 4 / 5 },
    { label: '1:1 Square', value: 1 },
    { label: '9:16 Tall', value: 9 / 16 },
    { label: '4:3 Photo', value: 4 / 3 },
    { label: '16:9 Wide', value: 16 / 9 },
];

export default function ImageCropModal({
    file,
    defaultAspect = 3 / 4,
    onCancel,
    onCropComplete,
    onUploadOriginal,
    isUploading = false,
}) {
    const [imageSrc, setImageSrc] = useState(null);
    const [aspect, setAspect] = useState(defaultAspect);
    const [zoom, setZoom] = useState(1);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [dragging, setDragging] = useState(false);
    const [imgSize, setImgSize] = useState({ width: 1, height: 1 });
    const dragStart = useRef({ x: 0, y: 0 });
    const frameRef = useRef(null);
    const imgRef = useRef(null);

    useEffect(() => {
        if (!file) return;
        const url = URL.createObjectURL(file);
        setImageSrc(url);
        setZoom(1);
        setOffset({ x: 0, y: 0 });
        return () => URL.revokeObjectURL(url);
    }, [file]);

    const handlePointerDown = (e) => {
        e.preventDefault();
        setDragging(true);
        dragStart.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
    };

    const handlePointerMove = useCallback(
        (e) => {
            if (!dragging) return;
            setOffset({
                x: e.clientX - dragStart.current.x,
                y: e.clientY - dragStart.current.y,
            });
        },
        [dragging]
    );

    const handlePointerUp = useCallback(() => {
        setDragging(false);
    }, []);

    useEffect(() => {
        if (!dragging) return;
        window.addEventListener('pointermove', handlePointerMove);
        window.addEventListener('pointerup', handlePointerUp);
        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerup', handlePointerUp);
        };
    }, [dragging, handlePointerMove, handlePointerUp]);

    const handleConfirmCrop = () => {
        const imgEl = imgRef.current;
        const frameEl = frameRef.current;
        if (!imgEl || !frameEl) return;

        const frameRect = frameEl.getBoundingClientRect();
        const imgRect = imgEl.getBoundingClientRect();

        const scaleX = imgEl.naturalWidth / imgRect.width;
        const scaleY = imgEl.naturalHeight / imgRect.height;

        const sx = (frameRect.left - imgRect.left) * scaleX;
        const sy = (frameRect.top - imgRect.top) * scaleY;
        const sw = frameRect.width * scaleX;
        const sh = frameRect.height * scaleY;

        const targetHeight = Math.min(1200, Math.max(600, Math.round(sh)));
        const targetWidth = Math.max(300, Math.round(targetHeight * aspect));

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetWidth, targetHeight);

        const clampedSx = Math.max(0, sx);
        const clampedSy = Math.max(0, sy);
        const clampedRight = Math.min(imgEl.naturalWidth, sx + sw);
        const clampedBottom = Math.min(imgEl.naturalHeight, sy + sh);
        const drawW = Math.max(1, clampedRight - clampedSx);
        const drawH = Math.max(1, clampedBottom - clampedSy);

        const dx = ((clampedSx - sx) / sw) * targetWidth;
        const dy = ((clampedSy - sy) / sh) * targetHeight;
        const dw = (drawW / sw) * targetWidth;
        const dh = (drawH / sh) * targetHeight;

        ctx.drawImage(
            imgEl,
            clampedSx,
            clampedSy,
            drawW,
            drawH,
            dx,
            dy,
            dw,
            dh
        );

        const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        canvas.toBlob(
            (blob) => {
                if (!blob) return;
                const ext = outputType === 'image/png' ? 'png' : 'jpg';
                const baseName = file.name.replace(/\.[^.]+$/, '');
                const croppedFile = new File([blob], `${baseName}-cropped.${ext}`, {
                    type: outputType,
                });
                onCropComplete(croppedFile);
            },
            outputType,
            0.92
        );
    };

    if (!file || !imageSrc) return null;

    // Fit base display dimensions nicely inside preview area
    const frameHeight = 320;
    const frameWidth = Math.round(frameHeight * aspect);
    const naturalAspect = imgSize.width / imgSize.height || 1;
    const baseScale =
        naturalAspect > aspect
            ? frameHeight / imgSize.height
            : frameWidth / imgSize.width;
    const displayW = imgSize.width * baseScale;
    const displayH = imgSize.height * baseScale;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Crop image before upload"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
            <div className="w-full max-w-xl rounded-lg border bg-background p-5 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-base font-semibold">Crop Image</h3>
                        <p className="text-xs text-muted-foreground">
                            Drag image to reposition, zoom to adjust framing.
                        </p>
                    </div>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={onCancel}
                        disabled={isUploading}
                    >
                        Cancel
                    </Button>
                </div>

                {/* Aspect ratio selector */}
                <div className="flex flex-wrap gap-1.5">
                    {ASPECT_PRESETS.map((preset) => (
                        <button
                            key={preset.label}
                            type="button"
                            onClick={() => {
                                setAspect(preset.value);
                                setOffset({ x: 0, y: 0 });
                                setZoom(1);
                            }}
                            className={`px-2.5 py-1 text-xs font-medium rounded border transition-colors ${
                                Math.abs(aspect - preset.value) < 0.01
                                    ? 'bg-primary text-primary-foreground border-primary'
                                    : 'bg-background text-foreground hover:bg-muted'
                            }`}
                        >
                            {preset.label}
                        </button>
                    ))}
                </div>

                {/* Interactive crop frame */}
                <div className="flex justify-center bg-muted/60 rounded-md p-4 overflow-hidden">
                    <div
                        ref={frameRef}
                        onPointerDown={handlePointerDown}
                        style={{
                            width: Math.min(frameWidth, 420),
                            height:
                                frameWidth > 420
                                    ? Math.round((420 / frameWidth) * frameHeight)
                                    : frameHeight,
                        }}
                        className="relative overflow-hidden border-2 border-primary bg-black cursor-grab active:cursor-grabbing select-none touch-none flex items-center justify-center"
                    >
                        <img
                            ref={imgRef}
                            src={imageSrc}
                            alt="Crop preview"
                            draggable={false}
                            onLoad={(e) => {
                                setImgSize({
                                    width: e.currentTarget.naturalWidth || 1,
                                    height: e.currentTarget.naturalHeight || 1,
                                });
                            }}
                            style={{
                                width: `${displayW}px`,
                                height: `${displayH}px`,
                                maxWidth: 'none',
                                transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                                transformOrigin: 'center center',
                            }}
                            className="pointer-events-none select-none"
                        />
                    </div>
                </div>

                {/* Zoom controls */}
                <div className="flex items-center gap-3">
                    <ZoomOut className="h-4 w-4 text-muted-foreground shrink-0" />
                    <input
                        type="range"
                        min={0.5}
                        max={3}
                        step={0.05}
                        value={zoom}
                        aria-label="Zoom image"
                        onChange={(e) => setZoom(parseFloat(e.target.value))}
                        className="w-full accent-primary"
                    />
                    <ZoomIn className="h-4 w-4 text-muted-foreground shrink-0" />
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                            setZoom(1);
                            setOffset({ x: 0, y: 0 });
                        }}
                        title="Reset framing"
                    >
                        <RotateCcw className="h-3.5 w-3.5" />
                    </Button>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => onUploadOriginal(file)}
                        disabled={isUploading}
                    >
                        Skip Crop (Original)
                    </Button>
                    <Button
                        type="button"
                        size="sm"
                        onClick={handleConfirmCrop}
                        disabled={isUploading}
                        className="gap-2"
                    >
                        {isUploading && <Loader2 className="h-4 w-4 animate-spin" />}
                        {isUploading ? 'Uploading…' : 'Crop & Upload'}
                    </Button>
                </div>
            </div>
        </div>
    );
}
