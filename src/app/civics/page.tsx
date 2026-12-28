import type { Metadata } from "next";
import CivicsQuiz from "./civics-quiz";

export const metadata: Metadata = {
    title: "U.S. Citizenship Civics Test Practice (All 128 Official USCIS Questions)",
    description:
        "Free interactive practice quiz for the official 128-question USCIS naturalization civics test (2025 version). Study with random mode, 65/20 exemption filter, state-specific answers, and mistake tracking.",
    keywords: [
        "US civics quiz",
        "USCIS practice test",
        "citizenship test quiz",
        "naturalization test",
        "civics practice",
    ],
    openGraph: {
        title: "U.S. Citizenship Civics Test Practice (All 128 Official USCIS Questions)",
        description:
            "Free interactive practice quiz for the official 128-question USCIS naturalization civics test (2025 version). Study with random mode, 65/20 exemption filter, state-specific answers, and mistake tracking.",
        url: "https://jtambe.github.io/civics",
        type: "website",
        images: [{ url: "https://jtambe.github.io/LinkedinProfile.jpg" }],
    },
    alternates: {
        canonical: "https://jtambe.github.io/civics",
    },
    twitter: {
        card: "summary_large_image",
        title: "U.S. Citizenship Civics Test Practice (All 128 Official USCIS Questions)",
        description:
            "Free interactive practice quiz for the official 128-question USCIS naturalization civics test (2025 version). Study with random mode, 65/20 exemption filter, state-specific answers, and mistake tracking.",
        images: ["https://jtambe.github.io/LinkedinProfile.jpg"],
    },
};

export default function CivicsPage() {
    const structuredData = [
        {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "2026 U.S. Civics Test Practice Quiz",
            url: "https://jtambe.github.io/civics",
            applicationCategory: "EducationalApplication",
            operatingSystem: "Any",
            description: metadata.description,
            isAccessibleForFree: true,
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://jtambe.github.io/" },
                { "@type": "ListItem", position: 2, name: "Civics Test Practice", item: "https://jtambe.github.io/civics" },
            ],
        },
    ];

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
            <CivicsQuiz />
        </>
    );
}

