'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';

import { createSyllabus, updateSyllabus } from '@/actions/syllabus.action';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import FormField from '../ui/FormField';
import UploadCard from '../ui/UploadCard';
import { toast } from '@/hooks/use-toast';

const syllabusFormSchema = z.object({
    course: z.string().min(1, { message: 'Course is required' }),
    sem: z.string().min(1, { message: 'Semester is required' }),
    syllabus: z.string().min(1, { message: 'Syllabus title is required' }),
    yearOfScheme: z
        .string()
        .min(1, { message: 'Year of Scheme is required' })
        .max(9, { message: 'Year of Scheme must be at most 9 characters (e.g. 2019)' })
        .trim(),
    pdfUrl: z.string().min(1, { message: 'PDF URL is required' }),
});

const SyllabusForm = ({
    courses = [],
    initialData,
    onSuccess,
    onCancel,
    refreshSyllabi,
}) => {
    const isEditing = Boolean(initialData?._id);
    const {
        register,
        control,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
        setValue,
    } = useForm({
        resolver: zodResolver(syllabusFormSchema),
        defaultValues: {
            course:
                initialData?.course?._id ||
                initialData?.course ||
                '',
            sem: initialData?.sem || '',
            syllabus: initialData?.syllabus || '',
            yearOfScheme: initialData?.yearOfScheme || '',
            pdfUrl: initialData?.pdfUrl || '',
        },
    });

    const mutation = useMutation({
        mutationFn: async (data) => {
            if (isEditing) {
                return updateSyllabus(initialData._id, data);
            }
            return createSyllabus(data);
        },
        onSuccess: () => {
            if (!isEditing) reset();
            toast({
                variant: 'success',
                title: isEditing ? 'Syllabus updated' : 'Syllabus added',
                description: isEditing
                    ? 'Syllabus updated successfully.'
                    : 'Syllabus added successfully.',
            });
            refreshSyllabi?.();
            onSuccess?.();
        },
        onError: (error) => {
            toast({
                variant: 'destructive',
                title: isEditing
                    ? 'Unable to update syllabus'
                    : 'Unable to add syllabus',
                description: error?.message || 'Please try again.',
            });
        },
    });

    const onSubmit = (data) => {
        mutation.mutate(data);
    };

    const pdfUrl = watch('pdfUrl');

    return (
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                    <Label htmlFor="course" className="text-sm font-medium">
                        Course
                        <span className="ml-0.5 text-destructive">*</span>
                    </Label>
                    <Controller
                        name="course"
                        control={control}
                        render={({ field }) => (
                            <Select
                                value={field.value}
                                onValueChange={field.onChange}
                            >
                                <SelectTrigger id="course" className="h-10 w-full">
                                    <SelectValue placeholder="Select a course" />
                                </SelectTrigger>
                                <SelectContent>
                                    {courses.map((course) => (
                                        <SelectItem
                                            key={course._id}
                                            value={course._id}
                                        >
                                            {course.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    />
                    {errors?.course && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.course.message}
                        </p>
                    )}
                </div>
                <FormField
                    id="yearOfScheme"
                    label="Year of Scheme"
                    type="text"
                    placeholder="eg. 2024"
                    required
                    error={errors?.yearOfScheme}
                    {...register('yearOfScheme')}
                />
                <FormField
                    id="sem"
                    label="Semester"
                    type="text"
                    placeholder="eg. S1 - S8"
                    required
                    error={errors?.sem}
                    {...register('sem')}
                />
                <FormField
                    id="syllabus"
                    label="Syllabus Title"
                    type="text"
                    placeholder="eg. KTU 2024 Scheme Syllabus"
                    required
                    error={errors?.syllabus}
                    {...register('syllabus')}
                />
            </div>

            <div className="space-y-2">
                <p className="text-sm font-medium">PDF</p>
                <UploadCard
                    value={pdfUrl}
                    onChange={(url) => setValue('pdfUrl', url)}
                    label="PDF"
                    fileName="Uploaded PDF"
                    endpoint="pdfUploader"
                    hint="PDF file. Max 16 MB."
                    isPdf={true}
                />
                {errors?.pdfUrl && (
                    <p className="text-xs font-medium text-destructive">
                        {errors.pdfUrl.message}
                    </p>
                )}
            </div>

            <div className="flex items-center gap-2">
                <Button
                    type="submit"
                    disabled={mutation.isPending}
                    className="w-full gap-2 sm:w-auto"
                >
                    {mutation.isPending && (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    )}
                    {mutation.isPending
                        ? 'Saving…'
                        : isEditing
                          ? 'Save Changes'
                          : 'Add Syllabus'}
                </Button>
                {onCancel && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onCancel}
                        disabled={mutation.isPending}
                    >
                        Cancel
                    </Button>
                )}
            </div>
        </form>
    );
};

export default SyllabusForm;
