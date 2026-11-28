import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const baseUrl = (
    process.env.NEXT_PUBLIC_APP_URL || 'https://cse.gecskp.ac.in'
).replace(/\/$/, '');

const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Department of Computer Science and Engineering, GEC Sreekrishnapuram',
    url: baseUrl,
    parentOrganization: {
        '@type': 'CollegeOrUniversity',
        name: 'Government Engineering College Sreekrishnapuram, Palakkad',
    },
    sameAs: [
        'https://www.instagram.com/cse_gecpkd/',
        'https://www.linkedin.com/company/csegecskp/',
        'https://github.com/csegecskp',
    ],
};

export default function WithNavLayout({ children }) {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
            />
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
        </>
    );
}
