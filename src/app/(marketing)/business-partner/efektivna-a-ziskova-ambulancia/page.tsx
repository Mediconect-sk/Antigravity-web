import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { faqJsonLd, pageJsonLd, pageMetadata } from "@/lib/seo";
import Content from "./Content";
import { UHRADY_FAQ } from "./faq";

const PATH = "/business-partner/efektivna-a-ziskova-ambulancia";

export const metadata: Metadata = pageMetadata(PATH);

export default function Page() {
    return (
        <>
            <JsonLd data={[...pageJsonLd(PATH), faqJsonLd(UHRADY_FAQ)]} />
            <Content />
        </>
    );
}
