'use client';

import { useState, useRef } from 'react';
import { RefreshCw, Trash2, UploadCloud, FileText, Crop, Loader2 } from 'lucide-react';

import { UploadDropzone, generateReactHelpers } from '@/components/uploadthing';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import ImageCropModal from './ImageCropModal';

const { useUploadThing } = generateReactHelpers();

export default function UploadCard({
    value,
    onChange,
    label = 'Image',
    hint = 'PNG, JPG. Max 4 MB.',
    fileName,
    endpoint = 'imageUploader',
    isPdf = false,
    defaultAspect = 3 / 4,
}) {
    const isPdfFile =
        isPdf ||
        endpoint === 'pdfUploader' ||
        (typeof value === 'string' && value.endsWith('.pdf'));

    const [pendingFile, setPendingFile] = useState(null);
    const fileInputRef = useRef(null);

    const handleError = (error) => {
        const msg = error?.message || '';
        let description = msg;
        if (msg.includes('FetchError') || msg.toLowerCase().includes('failed to fetch')) {
            description =
                'Network or ad-blocker error. If you use Brave or an ad-blocker (uBlock), allow uploadthing.com, and make sure pnpm dev was restarted after setting UPLOADTHING_TOKEN.';
        }
        toast({
            variant: 'destructive',
            title: `Unable to upload ${isPdfFile ? 'PDF' : 'image'}`,
            description: description || 'Please try again.',
        });
    };

    const { startUpload, isUploading } = useUploadThing(endpoint, {
        onClientUploadComplete: (res) => {
            const uploadedUrl = res?.[0]?.ufsUrl || res?.[0]?.url;
            if (uploadedUrl) {
                onChange(uploadedUrl);
                setPendingFile(null);
                toast({
                    variant: 'success',
                    title: 'Upload complete',
                    description: `Your ${isPdfFile ? 'PDF' : 'image'} has been uploaded.`,
                });
            } else {
                handleError(new Error('No file URL returned from upload provider'));
            }
        },
        onUploadError: (error) => {
            handleError(error);
        },
    });

    const handleImageSelected = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        e.target.value = '';
        if (!file.type.startsWith('image/')) {
            handleError(new Error('Please select a valid image file.'));
            return;
        }
        setPendingFile(file);
    };

    if (value) {
        return (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <div className="relative h-28 w-full max-w-[160px] overflow-hidden rounded-lg border bg-muted flex items-center justify-center">
                    {isPdfFile ? (
                        <div className="flex flex-col items-center justify-center gap-1 p-2 text-center text-muted-foreground">
                            <FileText className="h-8 w-8 text-primary" />
                            <span className="text-[10px] font-semibold uppercase tracking-wider">PDF</span>
                        </div>
                    ) : (
                        <img
                            src={value}
                            alt="Upload preview"
                            className="h-full w-full object-cover"
                        />
                    )}
                </div>
                <div className="min-w-0 flex-1 space-y-2">
                    <p className="truncate text-sm font-medium">
                        {fileName || (isPdfFile ? 'Uploaded PDF document' : 'Uploaded image')}
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Uploaded successfully.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {isPdfFile && (
                            <Button
                                type="button"
                                variant="secondary"
                                size="sm"
                                asChild
                            >
                                <a href={value} target="_blank" rel="noopener noreferrer">
                                    View File
                                </a>
                            </Button>
                        )}
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => onChange('')}
                        >
                            <RefreshCw className="h-3.5 w-3.5 mr-1" />
                            Replace
                        </Button>
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => onChange('')}
                        >
                            <Trash2 className="h-3.5 w-3.5 mr-1" />
                            Remove
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    if (!isPdfFile) {
        return (
            <>
                <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                        e.preventDefault();
                        const file = e.dataTransfer.files?.[0];
                        if (file && file.type.startsWith('image/')) {
                            setPendingFile(file);
                        }
                    }}
                    className={cn(
                        'overflow-hidden rounded-lg border border-dashed bg-muted/30 transition-colors',
                        'hover:border-primary'
                    )}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageSelected}
                        className="hidden"
                    />
                    <div className="flex flex-col items-center justify-center px-6 py-8 text-center">
                        <UploadCloud className="h-8 w-8 text-muted-foreground mb-2" />
                        <p className="text-sm font-medium text-foreground mb-1">
                            Drop an image here or choose a file to crop &amp; upload
                        </p>
                        <p className="text-xs text-muted-foreground mb-4">
                            Manual crop &amp; framing included before upload
                        </p>
                        <Button
                            type="button"
                            size="sm"
                            disabled={isUploading}
                            onClick={() => fileInputRef.current?.click()}
                            className="gap-2"
                        >
                            {isUploading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Crop className="h-4 w-4" />
                            )}
                            {isUploading ? 'Uploading…' : `Select & Crop ${label}`}
                        </Button>
                    </div>
                    <div className="flex items-center justify-center gap-2 border-t bg-background px-4 py-2">
                        <UploadCloud className="h-3.5 w-3.5 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">
                            {label} — {hint}
                        </p>
                    </div>
                </div>

                {pendingFile && (
                    <ImageCropModal
                        file={pendingFile}
                        defaultAspect={defaultAspect}
                        isUploading={isUploading}
                        onCancel={() => setPendingFile(null)}
                        onCropComplete={(croppedFile) => startUpload([croppedFile])}
                        onUploadOriginal={(origFile) => startUpload([origFile])}
                    />
                )}
            </>
        );
    }

    return (
        <div
            className={cn(
                'overflow-hidden rounded-lg border border-dashed bg-muted/30 transition-colors',
                'focus-within:border-primary'
            )}
        >
            <UploadDropzone
                endpoint={endpoint}
                onClientUploadComplete={(res) => {
                    const uploadedUrl = res?.[0]?.ufsUrl || res?.[0]?.url;
                    if (uploadedUrl) {
                        onChange(uploadedUrl);
                        toast({
                            variant: 'success',
                            title: 'Upload complete',
                            description: 'Your PDF has been uploaded.',
                        });
                    } else {
                        handleError(new Error('No file URL returned from upload provider'));
                    }
                }}
                onUploadError={handleError}
                className="ut-label:text-sm ut-label:font-medium ut-label:text-foreground ut-upload-icon:text-muted-foreground ut-button:bg-primary ut-button:text-primary-foreground ut-button:rounded-md ut-button:h-9 ut-button:px-4 ut-button:text-sm ut-button:font-medium ut-allowed-content:text-xs ut-allowed-content:text-muted-foreground"
            />
            <div className="flex items-center justify-center gap-2 border-t bg-background px-4 py-2">
                <UploadCloud className="h-3.5 w-3.5 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">
                    {label} — {hint}
                </p>
            </div>
        </div>
    );
}
