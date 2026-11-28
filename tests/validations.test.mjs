import test from 'node:test';
import assert from 'node:assert/strict';
import {
    facultySchema,
    blogSchema,
    eventSchema,
    magazineSchema,
    syllabusSchema,
    subjectSchema,
    placementStatSchema,
    successStorySchema,
} from '../src/lib/validations/index.js';

test('Validation: Core Schema Enforcement', async (t) => {
    await t.test('facultySchema validates correct payload', () => {
        const valid = {
            name: 'Dr. John Doe',
            designation: 'Associate Professor',
            employeeType: 'Faculty',
            dateOfJoining: '2020-01-15',
            email: 'john.doe@example.com',
            phone: '+91 9876543210',
            imageUrl: 'https://example.com/photo.jpg',
        };
        const result = facultySchema.safeParse(valid);
        assert.equal(result.success, true);
    });

    await t.test('facultySchema rejects invalid email or missing fields', () => {
        const invalid = {
            name: 'Dr. John Doe',
            designation: 'Professor',
            employeeType: 'Faculty',
            dateOfJoining: '2020-01-15',
            email: 'not-an-email',
            phone: '12345',
        };
        const result = facultySchema.safeParse(invalid);
        assert.equal(result.success, false);
    });

    await t.test('blogSchema validates correctly', () => {
        const valid = {
            name: 'AI in 2026',
            authorName: 'Jane Doe',
            type: 'Technology',
        };
        const result = blogSchema.safeParse(valid);
        assert.equal(result.success, true);
        assert.equal(result.data.authorPosition, '');
    });

    await t.test('eventSchema validates and defaults posters', () => {
        const valid = {
            name: 'Tech Symposium',
            date: '2026-11-20',
            details: 'Annual CSE symposium',
            mode: 'In-person',
        };
        const result = eventSchema.safeParse(valid);
        assert.equal(result.success, true);
        assert.deepEqual(result.data.posters, []);
    });

    await t.test('magazineSchema requires title and category', () => {
        const result = magazineSchema.safeParse({
            title: '',
            category: 'Tech',
            date: '2026-05',
            driveUrl: 'https://example.com/doc.pdf',
        });
        assert.equal(result.success, false);
    });

    await t.test('syllabusSchema matches Mongoose Syllabus model fields', () => {
        const valid = syllabusSchema.safeParse({
            course: '507f1f77bcf86cd799439011',
            yearOfScheme: '2024',
            sem: 'S1 - S8',
            syllabus: 'B.Tech CSE 2024 Scheme',
            pdfUrl: 'https://utfs.io/f/syllabus.pdf',
        });
        assert.equal(valid.success, true);

        const missingSyllabusTitle = syllabusSchema.safeParse({
            course: '507f1f77bcf86cd799439011',
            yearOfScheme: '2024',
            pdfUrl: 'https://utfs.io/f/syllabus.pdf',
        });
        assert.equal(missingSyllabusTitle.success, false);
    });

    await t.test('subjectSchema enforces semester and subCode fields', () => {
        const valid = subjectSchema.safeParse({
            courseId: '507f1f77bcf86cd799439011',
            yearOfScheme: '2019',
            semester: 'S5',
            subCode: 'CST301',
            name: 'Formal Languages and Automata Theory',
            description: 'Core theory course',
            pdfUrl: 'https://utfs.io/f/cst301.pdf',
        });
        assert.equal(valid.success, true);
    });

    await t.test('placementStatSchema coerces offersCount and restricts enums', () => {
        const valid = placementStatSchema.safeParse({
            batch: '2022-26',
            program: 'B.Tech',
            category: 'Company-wise',
            companyOrStudentName: 'TCS',
            offersCount: '12',
        });
        assert.equal(valid.success, true);
        assert.equal(valid.data.offersCount, 12);

        const badProgram = placementStatSchema.safeParse({
            batch: '2022-26',
            program: 'Diploma',
            category: 'Company-wise',
            companyOrStudentName: 'TCS',
        });
        assert.equal(badProgram.success, false);
    });

    await t.test('successStorySchema validates alumni/student entries', () => {
        const valid = successStorySchema.safeParse({
            personType: 'alumni',
            name: 'Ananya S.',
            person: 'Software Engineer',
            title: 'Global Hackathon Winner',
            year: '2024',
        });
        assert.equal(valid.success, true);
        assert.equal(valid.data.year, 2024);
    });
});
