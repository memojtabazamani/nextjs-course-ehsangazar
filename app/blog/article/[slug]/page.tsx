'use client'

import { useParams } from "next/navigation";  // Changed from next/router

export default function Article() {
    const params = useParams();  // useParams instead of useRouter
    const slug = params.slug;

    console.log(slug);

    return (
        <div>
            Article: {slug}
        </div>
    )
}