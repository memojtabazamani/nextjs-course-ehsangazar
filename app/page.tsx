import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import Page from "@/app/about/page";
import {NextPageContext} from "next";
import Layout from "@/components/Layouts/Layout";
import styled from 'styled-components';

// 👇 متادیتای این صفحه
export const metadata = {
    title: "Home Page",
    description: "Welcome to React Advance",
};
const Title = styled.h1`
    font-size: 4rem;
    text-align: ${(props) => props.align};
    color: aqua;
`
export default function Home(props) {
    return (
        <div className={"container"}>
            <Head>
                <title>
                    Home Page
                </title>
            </Head>
            <Layout>
                <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
                   <Title align="left">
                       Hello Bro From Style Components!
                   </Title>
                    <main
                        className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
                        <h1 className="title">
                            Welcome to React Advance
                        </h1>
                        <Link href="/about">
                            About Us
                        </Link>
                    </main>
                    <p>
                        Sample P
                    </p>
                </div>
            </Layout>
        </div>
    );
}

Home.getInitialProps = async (ctx: NextPageContext) => {
    const res = await fetch('https://api.github.com/repos/vercel/next.js')
    const json = await res.json()
    return {stars: json.stargazers_count}
}
