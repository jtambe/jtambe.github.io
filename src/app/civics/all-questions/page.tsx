import type { Metadata } from "next";
import AllQuestionsClient from "./all-questions-client";

export const metadata: Metadata = {
    title: "All 128 USCIS Civics Test Questions and Answers",
    description:
        "Complete study guide with all 128 official USCIS naturalization civics test questions and answers (2025 version), organized by American Government, American History, and Symbols & Holidays, including 65/20 exemption questions.",
    keywords: [
        "USCIS civics questions",
        "US citizenship test",
        "naturalization civics",
        "128 civics questions",
        "civics answers",
    ],
    openGraph: {
        title: "All 128 USCIS Civics Test Questions and Answers",
        description:
            "Complete study guide with all 128 official USCIS naturalization civics test questions and answers (2025 version), organized by American Government, American History, and Symbols & Holidays, including 65/20 exemption questions.",
        url: "https://jtambe.github.io/civics/all-questions",
        type: "website",
        images: [{ url: "https://jtambe.github.io/LinkedinProfile.jpg" }],
    },
    alternates: {
        canonical: "https://jtambe.github.io/civics/all-questions",
    },
    twitter: {
        card: "summary_large_image",
        title: "All 128 USCIS Civics Test Questions and Answers",
        description:
            "Complete study guide with all 128 official USCIS naturalization civics test questions and answers (2025 version), organized by American Government, American History, and Symbols & Holidays, including 65/20 exemption questions.",
        images: ["https://jtambe.github.io/LinkedinProfile.jpg"],
    },
};

export default function AllQuestionsPage() {
    const questions = [
        {
            question: "How many questions are asked on the 2025 naturalization civics test?",
            answer: "The officer asks up to 20 questions from the 128-question list. The test stops when the applicant answers 12 correctly or answers 9 incorrectly.",
        },
        {
            question: "How many correct answers are needed to pass?",
            answer: "Applicants must answer at least 12 of the 20 questions correctly to pass.",
        },
        {
            question: "Who takes the 2025 civics test?",
            answer: "Applicants who filed Form N-400 on or after October 20, 2025 take the 2025 test. Applicants who filed before that date generally take the 2008 test.",
        },
        {
            question: "What is the 65/20 special consideration?",
            answer: "Applicants age 65 or older who have been a lawful permanent resident for at least 20 years may study the 20 questions marked with an asterisk and may be asked 10 questions from that set.",
        },
    ];
    const structuredData = [
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://jtambe.github.io/" },
                { "@type": "ListItem", position: 2, name: "Civics Test Practice", item: "https://jtambe.github.io/civics" },
                { "@type": "ListItem", position: 3, name: "All Questions and Answers", item: "https://jtambe.github.io/civics/all-questions" },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: questions.map(({ question, answer }) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
            })),
        },
    ];

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
            <AllQuestionsClient />
        </>
    );
}
