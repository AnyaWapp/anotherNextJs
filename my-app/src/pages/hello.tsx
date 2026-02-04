import type {NextPage} from "next";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";

const Hello: NextPage = () => {
    return (
    <div>
        <Head>
            <title> Hello World Page</title>
            <meta property="og:title" content="Hello World" key="title"/>
        </Head>
        <div>Hello World!</div>
        <div>
            <a href="https:ign.com"> external linkyyy</a>
            <Link href="\names-ssg"> internal ssg page</Link>.
            <Link href="\names-ssr"> internal ssr page</Link>.
            <Image
                src="/Wombat.jpg"
                alt="Wombat"
                width={400}
                height={160}
            />
        </div>
    </div>
    );
}

export default Hello;