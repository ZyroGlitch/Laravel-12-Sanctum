import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Home',
        href: '/post',
    },
];

export default function Post() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Home" />
            <div>
                <h1 className="text-4xl text-green-400">POST PAGE</h1>
            </div>
        </AppLayout>
    );
}
