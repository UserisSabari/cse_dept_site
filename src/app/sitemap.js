export default function sitemap() {
    const baseUrl = (
        process.env.NEXT_PUBLIC_APP_URL || 'https://cse.gecskp.ac.in'
    ).replace(/\/$/, '');

    const routes = [
        '/',
        '/aboutus',
        '/academics',
        '/people',
        '/placements',
        '/activity',
        '/activity/events',
        '/activity/magazine',
        '/activity/student_gp',
        '/achievement',
        '/achievement/more-acheivers',
        '/gallery',
        '/developers',
    ];

    return routes.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '/' ? 'weekly' : 'monthly',
        priority: route === '/' ? 1.0 : 0.8,
    }));
}
