export default function robots() {
    const baseUrl =
        process.env.NEXT_PUBLIC_APP_URL || 'https://cse.gecskp.ac.in';
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/admin/', '/api/'],
            },
        ],
        sitemap: `${baseUrl.replace(/\/$/, '')}/sitemap.xml`,
    };
}
