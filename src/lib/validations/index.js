import { z } from 'zod';

export const facultySchema = z.object({
    name: z.string().trim().min(1, 'Employee name is required'),
    designation: z.string().trim().min(1, 'Designation is required'),
    employeeType: z.string().trim().min(1, 'Employee type is required'),
    dateOfJoining: z.string().trim().min(1, 'Date of joining is required'),
    email: z.string().trim().email('Enter a valid email address'),
    phone: z.string().trim().min(1, 'Phone number is required'),
    imageUrl: z.string().optional().default(''),
});

export const blogSchema = z.object({
    name: z.string().trim().min(1, 'Blog title is required'),
    authorName: z.string().trim().min(1, 'Author name is required'),
    type: z.string().trim().min(1, 'Blog category is required'),
    authorPosition: z.string().trim().optional().default(''),
    authorImage: z.string().optional().default(''),
    authorLinkedin: z.string().optional().default(''),
    content: z.string().optional().default(''),
    details: z.string().optional().default(''),
});

export const eventSchema = z.object({
    name: z.string().trim().min(1, 'Event name is required'),
    date: z
        .union([z.string(), z.date()])
        .transform((val) => (val instanceof Date ? val.toISOString() : String(val))),
    details: z.string().trim().min(1, 'Details are required'),
    mode: z.string().trim().min(1, 'Mode is required'),
    academicYear: z.string().trim().optional().default(''),
    posters: z.array(z.string()).optional().default([]),
    regLinks: z
        .union([z.string(), z.array(z.string())])
        .optional()
        .default(''),
});

export const magazineSchema = z.object({
    name: z.string().trim().min(1, 'Magazine name is required'),
    category: z.string().trim().min(1, 'Category is required'),
    date: z.string().trim().min(1, 'Date is required'),
    description: z.string().optional().default(''),
    pdfUrl: z.string().optional().default(''),
    frontPageUrl: z.string().optional().default(''),
});

export const syllabusSchema = z.object({
    course: z.string().trim().min(1, 'Course is required'),
    yearOfScheme: z.string().trim().min(1, 'Year of Scheme is required').max(9),
    sem: z.string().trim().min(1, 'Semester is required'),
    syllabus: z.string().trim().min(1, 'Syllabus title is required'),
    pdfUrl: z.string().trim().min(1, 'PDF URL is required'),
});

export const placementStatSchema = z.object({
    batch: z.string().trim().min(1, 'Batch is required'),
    program: z.enum(['B.Tech', 'M.Tech']).default('B.Tech'),
    category: z.enum(['Company-wise', 'Student-wise']).default('Company-wise'),
    companyOrStudentName: z.string().trim().min(1, 'Company or student name is required'),
    roleOrDetails: z.string().trim().optional().default(''),
    offersCount: z.coerce.number().int().min(1).default(1),
    packageLpa: z.string().trim().optional().default(''),
});

export const successStorySchema = z.object({
    personType: z.enum(['alumni', 'student']),
    name: z.string().trim().min(1, 'Name is required'),
    person: z.string().trim().min(1, 'Summary or role is required'),
    title: z.string().trim().optional().default(''),
    description: z.string().trim().optional().default(''),
    year: z.coerce.number().int().min(1999).max(2100),
});

export const advisoryBoardSchema = z.object({
    name: z.string().trim().min(1, 'Name is required'),
    designation: z.string().trim().min(1, 'Designation is required'),
    position: z.string().trim().min(1, 'Position is required'),
    imageUrl: z.string().trim().min(1, 'Image URL is required'),
});

export const associationMemberSchema = z.object({
    name: z.string().trim().min(1, 'Name is required'),
    year: z.string().trim().min(1, 'Year is required'),
    designation: z.string().trim().min(1, 'Designation is required'),
    mailId: z.string().trim().email('Enter a valid email address'),
    imageUrl: z.string().trim().min(1, 'Image URL is required'),
    linkedinUrl: z.string().trim().optional().default(''),
    about: z.string().trim().optional().default(''),
});

export const certificateSchema = z.object({
    name: z.string().trim().min(1, 'Name is required'),
    imageUrl: z.string().trim().min(1, 'Image URL is required'),
});

export const courseSchema = z.object({
    name: z.string().trim().min(1, 'Course name is required'),
    description: z.string().trim().min(1, 'Description is required'),
    imageUrl: z.string().trim().min(1, 'Image URL is required'),
    pdfUrl: z.string().trim().min(1, 'PDF URL is required'),
});

export const facilitySchema = z.object({
    name: z.string().trim().min(1, 'Facility name is required'),
    description: z.string().trim().min(1, 'Description is required'),
    pdfUrl: z.string().trim().min(1, 'PDF URL is required'),
});

export const gallerySchema = z.object({
    name: z.string().trim().min(1, 'Name is required'),
    image: z.string().trim().min(1, 'Image URL is required'),
    imgDescription: z.string().trim().min(1, 'Image description is required'),
});

export const posterSchema = z.object({
    name: z.string().trim().min(1, 'Poster name is required'),
    imageUrl: z.string().trim().min(1, 'Image URL is required'),
    description: z.string().trim().min(1, 'Description is required'),
});

export const recruiterSchema = z.object({
    companyName: z.string().trim().min(1, 'Company name is required'),
    companyLogo: z.string().trim().min(1, 'Company logo URL is required'),
});

export const studentSchema = z.object({
    course: z.string().trim().min(1, 'Course is required'),
    batch: z.string().trim().min(1, 'Batch is required'),
    name: z.string().trim().min(1, 'Student name is required'),
});

export const studentGroupSchema = z.object({
    name: z.string().trim().min(1, 'Group name is required'),
    description: z.string().trim().min(1, 'Description is required'),
    logoUrl: z.string().trim().min(1, 'Logo URL is required'),
});

export const subjectSchema = z.object({
    courseId: z.string().trim().min(1, 'Course is required'),
    yearOfScheme: z.string().trim().min(1, 'Year of scheme is required'),
    semester: z.string().trim().min(1, 'Semester is required'),
    subCode: z.string().trim().min(1, 'Subject code is required'),
    name: z.string().trim().min(1, 'Subject name is required'),
    description: z.string().trim().min(1, 'Description is required'),
    pdfUrl: z.string().trim().min(1, 'PDF URL is required'),
});

export const topperSchema = z.object({
    category: z.string().trim().min(1, 'Category is required'),
    name: z.string().trim().min(1, 'Student name is required'),
    batch: z.string().trim().min(1, 'Batch is required'),
    course: z.string().trim().min(1, 'Course is required'),
    year: z.string().trim().min(1, 'Year is required'),
    sem: z.string().trim().min(1, 'Semester is required'),
    cgpa: z.coerce.number().min(0).max(10),
    sgpa: z.coerce.number().min(0).max(10),
    imageUrl: z.string().trim().min(1, 'Image URL is required'),
});
