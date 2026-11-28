'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';

import {
    createSuccessStory,
    updateSuccessStory,
} from '@/actions/successstory.action';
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
import { toast } from '@/hooks/use-toast';

const storyFormSchema = z.object({
    personType: z.enum(['student', 'alumni']),
    name: z.string().min(1, { message: 'Person name is required' }),
    person: z.string().min(1, { message: 'Summary or role is required' }),
    title: z.string().optional().default(''),
    description: z.string().optional().default(''),
    year: z.coerce
        .number()
        .int()
        .min(1999, { message: 'Enter a valid year (>= 1999)' })
        .max(2100),
});

const SuccessStoryForm = ({
    initialData,
    onSuccess,
    onCancel,
    refreshStories,
}) => {
    const isEditing = Boolean(initialData?._id);
    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(storyFormSchema),
        defaultValues: {
            personType: initialData?.personType || 'student',
            name: initialData?.name || '',
            person: initialData?.person || '',
            title: initialData?.title || '',
            description: initialData?.description || '',
            year: initialData?.year || new Date().getFullYear(),
        },
    });

    const mutation = useMutation({
        mutationFn: async (data) => {
            if (isEditing) {
                return updateSuccessStory(initialData._id, data);
            }
            return createSuccessStory(data);
        },
        onSuccess: () => {
            if (!isEditing) reset();
            toast({
                variant: 'success',
                title: isEditing ? 'Success story updated' : 'Success story added',
                description: isEditing
                    ? 'Success story updated successfully.'
                    : 'Success story added successfully.',
            });
            refreshStories?.();
            onSuccess?.();
        },
        onError: (error) => {
            toast({
                variant: 'destructive',
                title: isEditing
                    ? 'Unable to update success story'
                    : 'Unable to add success story',
                description: error?.message || 'Please try again.',
            });
        },
    });

    const onSubmit = (data) => {
        mutation.mutate(data);
    };

    return (
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                    <Label htmlFor="personType" className="text-sm font-medium">
                        Category
                        <span className="ml-0.5 text-destructive">*</span>
                    </Label>
                    <Controller
                        name="personType"
                        control={control}
                        render={({ field }) => (
                            <Select value={field.value} onValueChange={field.onChange}>
                                <SelectTrigger id="personType" className="h-10 w-full">
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="student">Student</SelectItem>
                                    <SelectItem value="alumni">Alumni</SelectItem>
                                </SelectContent>
                            </Select>
                        )}
                    />
                </div>
                <FormField
                    id="year"
                    label="Year"
                    type="number"
                    min="1999"
                    max="2100"
                    required
                    error={errors?.year}
                    {...register('year')}
                />
                <FormField
                    id="name"
                    label="Student / Alumnus Name"
                    type="text"
                    placeholder="eg. Ananya S."
                    required
                    error={errors?.name}
                    {...register('name')}
                />
                <FormField
                    id="person"
                    label="Role / Affiliation"
                    type="text"
                    placeholder="eg. Software Engineer, Google / 2020-24 Batch"
                    required
                    error={errors?.person}
                    {...register('person')}
                />
                <FormField
                    id="title"
                    label="Headline Title"
                    type="text"
                    placeholder="eg. Smart India Hackathon Winner"
                    className="sm:col-span-2"
                    error={errors?.title}
                    {...register('title')}
                />
                <FormField
                    id="description"
                    label="Story Summary"
                    type="text"
                    placeholder="Brief description of the achievement or milestone"
                    className="sm:col-span-2"
                    error={errors?.description}
                    {...register('description')}
                />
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
                          : 'Add Story'}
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

export default SuccessStoryForm;
