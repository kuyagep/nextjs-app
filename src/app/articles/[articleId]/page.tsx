"use client"
import Link from "next/link";
import { use } from "react";
export default  function NewArticle({ params, searchParams }:{
    params: Promise<{articleId: string}>;
    searchParams: Promise<{ lang?: "en" | "es" | "fr" }>
}) {
    const articleId = use(params).articleId;
    const { lang = "en" } = use(searchParams);
    return (
        <>
            <h1>{articleId}</h1>
            <p>Reading in {lang}</p>

            <div>
                <Link href={`/articles/${articleId}?lang=en`}>English</Link>
                <Link href={`/articles/${articleId}?lang=es`}>Spanish</Link>
                <Link href={`/articles/${articleId}?lang=fr`}>French</Link>
            </div>
        </>
    )
}