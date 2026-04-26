'use client'
import Layout from "@/components/Layouts/Layout";
export default function Page() {
    return (

        <Layout>
            <div style={{
                fontSize: '2rem',
                backgroundColor: 'white',
            }}>
                This is from Module!
            </div>
            <div className={"about container"}>
                This is About page
            </div>
            <p>
                Paragraph!
            </p>
            <style jsx>
                {`
                p {
                    color: red;
                }
            `}
            </style>
        </Layout>

    )
}