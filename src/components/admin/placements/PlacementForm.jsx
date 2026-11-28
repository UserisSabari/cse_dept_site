'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';

import {
    createPlacementStat,
    updatePlacementStat,
} from '@/actions/placement.action';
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

const placementFormSchema = z.object({
    batch: z.string().min(1, { message: 'Batch is required (e.g. 2022-26)' }),
    program: z.enum(['B.Tech', 'M.Tech']),
    category: z.enum(['Company-wise', 'Student-wise']),
    companyOrStudentName: z
        .string()
        .min(1, { message: 'Company or student name is required' }),
    roleOrDetails: z.string().optional().default(''),
    offersCount: z.coerce
        .number()
        .int()
        .min(1, { message: 'Offers must be at least 1' }),
    packageLpa: z.string().optional().default(''),
});

const PlacementForm = ({
    initialData,
    onSuccess,
    onCancel,
    refreshPlacements,
}) => {
    const isEditing = Boolean(initialData?._id);
    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(placementFormSchema),
        defaultValues: {
            batch: initialData?.batch || '',
            program: initialData?.program || 'B.Tech',
            category: initialData?.category || 'Company-wise',
            companyOrStudentName: initialData?.companyOrStudentName || '',
            roleOrDetails: initialData?.roleOrDetails || '',
            offersCount: initialData?.offersCount ?? 1,
            packageLpa: initialData?.packageLpa || '',
        },
    });

    const mutation = useMutation({
        mutationFn: async (data) => {
            if (isEditing) {
                return updatePlacementStat(initialData._id, data);
            }
            return createPlacementStat(data);
        },
        onSuccess: () => {
            if (!isEditing) reset();
            toast({
                variant: 'success',
                title: isEditing ? 'Placement record updated' : 'Placement record added',
                description: isEditing
                    ? 'Placement statistic updated successfully.'
                    : 'Placement statistic added successfully.',
            });
            refreshPlacements?.();
            onSuccess?.();
        },
        onError: (error) => {
            toast({
                variant: 'destructive',
                title: isEditing
                    ? 'Unable to update placement record'
                    : 'Unable to add placement record',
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
                <FormField
                    id="batch"
                    label="Batch"
                    type="text"
                    placeholder="eg. 2022-26"
                    required
                    error={errors?.batch}
                    {...register('batch')}
                />
                <div className="space-y-1.5">
                    <Label htmlFor="program" className="text-sm font-medium">
                        Program
                        <span className="ml-0.5 text-destructive">*</span>
                    </Label>
                    <Controller
                        name="program"
                        control={control}
                        render={({ field }) => (
                            <Select value={field.value} onValueChange={field.onChange}>
                                <SelectTrigger id="program" className="h-10 w-full">
                                    <SelectValue placeholder="Select program" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="B.Tech">B.Tech</SelectItem>
                                    <SelectItem value="M.Tech">M.Tech</SelectItem>
                                </SelectContent>
                            </Select>
                        )}
                    />
                </div>
                <div className="space-y-1.5">
                    <Label htmlFor="category" className="text-sm font-medium">
                        Category
                        <span className="ml-0.5 text-destructive">*</span>
                    </Label>
                    <Controller
                        name="category"
                        control={control}
                        render={({ field }) => (
                            <Select value={field.value} onValueChange={field.onChange}>
                                <SelectTrigger id="category" className="h-10 w-full">
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Company-wise">Company-wise</SelectItem>
                                    <SelectItem value="Student-wise">Student-wise</SelectItem>
                                </SelectContent>
                            </Select>
                        )}
                    />
                </div>
                <FormField
                    id="offersCount"
                    label="Offers Count"
                    type="number"
                    min="1"
                    required
                    error={errors?.offersCount}
                    {...register('offersCount')}
                />
                <FormField
                    id="companyOrStudentName"
                    label="Company / Student Name"
                    type="text"
                    placeholder="eg. TCS / Jane Doe"
                    className="sm:col-span-2"
                    required
                    error={errors?.companyOrStudentName}
                    {...register('companyOrStudentName')}
                />
                <FormField
                    id="roleOrDetails"
                    label="Role / Details"
                    type="text"
                    placeholder="eg. Software Engineer"
                    error={errors?.roleOrDetails}
                    {...register('roleOrDetails')}
                />
                <FormField
                    id="packageLpa"
                    label="Package (LPA)"
                    type="text"
                    placeholder="eg. 7.5 LPA"
                    error={errors?.packageLpa}
                    {...register('packageLpa')}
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
                          : 'Add Placement'}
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

export default PlacementForm;
