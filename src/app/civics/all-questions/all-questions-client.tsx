"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { MainSection, SubSection } from "../types";
import { CIVICS_QUESTIONS, SECTION_OPTIONS, SUBSECTION_MAP, US_STATES } from "../../../data/civics-data";
import { getAnswersForQuestion } from "../utils";

export default function AllQuestionsClient() {
    const [userState, setUserState] = useState("");
    const [expandedSections, setExpandedSections] = useState<Set<MainSection>>(new Set());
    const [expandedSubsections, setExpandedSubsections] = useState<Set<SubSection>>(new Set());
    const [expandedQuestions, setExpandedQuestions] = useState<Set<number>>(new Set());

    function toggleSection(section: MainSection) {
        setExpandedSections((previous) => {
            const next = new Set(previous);
            if (next.has(section)) next.delete(section);
            else next.add(section);
            return next;
        });
    }

    function toggleSubsection(subsection: SubSection) {
        setExpandedSubsections((previous) => {
            const next = new Set(previous);
            if (next.has(subsection)) next.delete(subsection);
            else next.add(subsection);
            return next;
        });
    }

    function toggleQuestion(questionId: number) {
        setExpandedQuestions((previous) => {
            const next = new Set(previous);
            if (next.has(questionId)) next.delete(questionId);
            else next.add(questionId);
            return next;
        });
    }

    function expandAll() {
        setExpandedSections(new Set(SECTION_OPTIONS));
        setExpandedSubsections(new Set(Object.values(SUBSECTION_MAP).flat()));
        setExpandedQuestions(new Set(CIVICS_QUESTIONS.map((question) => question.id)));
    }

    function collapseAll() {
        setExpandedSections(new Set());
        setExpandedSubsections(new Set());
        setExpandedQuestions(new Set());
    }

    const questionsBySection = useMemo(() => {
        const grouped = new Map<MainSection, Map<SubSection, typeof CIVICS_QUESTIONS>>();

        SECTION_OPTIONS.forEach((section) => {
            const subsections = new Map<SubSection, typeof CIVICS_QUESTIONS>();
            SUBSECTION_MAP[section].forEach((subsection) => subsections.set(subsection, []));
            grouped.set(section, subsections);
        });

        CIVICS_QUESTIONS.forEach((question) => {
            grouped.get(question.section)?.get(question.subsection)?.push(question);
        });

        return grouped;
    }, []);

    return (
        <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="mb-8 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 shadow-sm">
                <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                    All 128 USCIS Civics Test Questions and Answers
                </h1>
                <p className="mt-3 max-w-3xl text-gray-700">
                    Study all 128 official questions and accepted answers, organized by American Government, American History, and Symbols and Holidays.
                </p>
                <nav aria-label="Civics pages" className="print-hidden mt-4 flex flex-wrap gap-4">
                    <Link href="/" className="font-semibold text-blue-700 underline">Home</Link>
                    <Link href="/civics" className="font-semibold text-blue-700 underline">Practice with the civics quiz</Link>
                </nav>
            </div>

            <section aria-labelledby="test-context" className="mb-8 rounded-xl border border-indigo-200 bg-indigo-50 p-6">
                <h2 id="test-context" className="text-xl font-bold text-gray-900">
                    About the 2025 USCIS Naturalization Civics Test
                </h2>
                <p className="mt-3 text-gray-800">
                    Applicants who file Form N-400 on or after October 20, 2025 take the 2025 naturalization civics test. The officer asks up to 20 questions from the 128-question list; the test ends when you answer 12 correctly or 9 incorrectly, and 12 correct answers are needed to pass.
                </p>
                <p className="mt-3 text-gray-800">
                    The 65/20 special consideration is for applicants age 65 or older who have been lawful permanent residents for at least 20 years. They are tested on 10 questions from the 20 starred questions. Some answers change after elections or appointments, so{" "}
                    <Link
                        href="https://www.uscis.gov/citizenship/find-study-materials-and-resources/check-for-test-updates"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-blue-700 underline"
                    >
                        check USCIS for current test updates and elected officials
                    </Link>.
                </p>
            </section>

            <div className="print-hidden mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <label htmlFor="all-questions-state" className="mb-2 block text-sm font-semibold text-gray-700">
                    Your State (for state-specific questions)
                </label>
                <select
                    id="all-questions-state"
                    value={userState}
                    onChange={(event) => setUserState(event.target.value)}
                    className="w-full max-w-md rounded-lg border-2 border-gray-300 bg-white px-4 py-2.5 text-gray-900"
                >
                    <option value="">Select your state...</option>
                    {US_STATES.map((state) => (
                        <option key={state} value={state}>{state}</option>
                    ))}
                </select>
                <div className="mt-4 flex flex-wrap gap-3">
                    <button
                        type="button"
                        onClick={expandAll}
                        className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
                    >
                        Expand All
                    </button>
                    <button
                        type="button"
                        onClick={collapseAll}
                        className="rounded-lg border border-gray-400 bg-white px-4 py-2 font-semibold text-gray-800 hover:bg-gray-100"
                    >
                        Collapse All
                    </button>
                    <button
                        type="button"
                        onClick={() => window.print()}
                        className="rounded-lg border border-gray-400 bg-white px-4 py-2 font-semibold text-gray-800 hover:bg-gray-100"
                    >
                        Print / Save as PDF
                    </button>
                </div>
            </div>

            <div className="space-y-4">
                {SECTION_OPTIONS.map((section) => {
                    const subsectionMap = questionsBySection.get(section);
                    const totalSectionQuestions = Array.from(subsectionMap?.values() || []).reduce(
                        (sum, questions) => sum + questions.length,
                        0
                    );
                    const isSectionExpanded = expandedSections.has(section);
                    const sectionId = section.toLowerCase().replaceAll(" ", "-");

                    return (
                        <section key={section} className="overflow-hidden rounded-xl border-2 border-gray-300 bg-white shadow-md">
                            <h2 className="m-0">
                                <button
                                    type="button"
                                    aria-expanded={isSectionExpanded}
                                    aria-controls={`section-content-${sectionId}`}
                                    onClick={() => toggleSection(section)}
                                    className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-blue-50"
                                >
                                    <span className="flex items-center gap-4">
                                        <span aria-hidden="true" className="text-2xl font-bold text-blue-600">
                                            {isSectionExpanded ? "▼" : "▶"}
                                        </span>
                                        <span>
                                            <span className="block text-2xl font-bold text-gray-900">{section}</span>
                                            <span className="mt-1 block text-sm text-gray-600">
                                                {totalSectionQuestions} question{totalSectionQuestions !== 1 ? "s" : ""}
                                            </span>
                                        </span>
                                    </span>
                                    <span className="rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white">
                                        {totalSectionQuestions}
                                    </span>
                                </button>
                            </h2>

                            <div
                                id={`section-content-${sectionId}`}
                                hidden={!isSectionExpanded}
                                className="border-t-2 border-gray-300 bg-gray-50 p-4"
                            >
                                <div className="space-y-3">
                                    {Array.from(subsectionMap?.entries() || []).map(([subsection, questions]) => {
                                        const isSubsectionExpanded = expandedSubsections.has(subsection);
                                        const subsectionId = subsection.toLowerCase().replaceAll(" ", "-");

                                        return (
                                            <div key={subsection} className="overflow-hidden rounded-lg border-2 border-gray-300 bg-white shadow-sm">
                                                <h3 className="m-0">
                                                    <button
                                                        type="button"
                                                        aria-expanded={isSubsectionExpanded}
                                                        aria-controls={`subsection-content-${subsectionId}`}
                                                        onClick={() => toggleSubsection(subsection)}
                                                        className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-indigo-50"
                                                    >
                                                        <span className="flex items-center gap-3">
                                                            <span aria-hidden="true" className="text-xl font-semibold text-indigo-600">
                                                                {isSubsectionExpanded ? "▼" : "▶"}
                                                            </span>
                                                            <span>
                                                                <span className="block text-lg font-bold text-gray-900">{subsection}</span>
                                                                <span className="mt-0.5 block text-xs text-gray-600">
                                                                    {questions.length} question{questions.length !== 1 ? "s" : ""}
                                                                </span>
                                                            </span>
                                                        </span>
                                                        <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-800">
                                                            {questions.length}
                                                        </span>
                                                    </button>
                                                </h3>

                                                <div
                                                    id={`subsection-content-${subsectionId}`}
                                                    hidden={!isSubsectionExpanded}
                                                    className="border-t border-gray-200 bg-gradient-to-br from-gray-50 to-blue-50 p-3"
                                                >
                                                    <div className="space-y-2">
                                                        {questions.map((question) => {
                                                            const isQuestionExpanded = expandedQuestions.has(question.id);
                                                            const answers = getAnswersForQuestion(question, userState);
                                                            const metadataAnswers = answers.filter((answer) => answer.startsWith("__META_"));
                                                            const regularAnswers = answers.filter((answer) => !answer.startsWith("__META_"));

                                                            return (
                                                                <article key={question.id} className="overflow-hidden rounded-lg border border-gray-300 bg-white shadow-sm">
                                                                    <h3 className="m-0">
                                                                        <button
                                                                            type="button"
                                                                            aria-expanded={isQuestionExpanded}
                                                                            aria-controls={`question-answers-${question.id}`}
                                                                            onClick={() => toggleQuestion(question.id)}
                                                                            className="flex w-full items-start gap-3 p-3 text-left transition-colors hover:bg-gray-50"
                                                                        >
                                                                            <span aria-hidden="true" className="mt-1 flex-shrink-0 text-base font-semibold text-gray-600">
                                                                                {isQuestionExpanded ? "▼" : "▶"}
                                                                            </span>
                                                                            <span className="flex-grow">
                                                                                <span className="mb-1.5 flex flex-wrap items-center gap-2">
                                                                                    <span className="rounded-full bg-gray-700 px-2.5 py-0.5 text-xs font-bold text-white">
                                                                                        #{question.id}
                                                                                    </span>
                                                                                    {question.isFor65Plus && (
                                                                                        <span
                                                                                            title="65/20 exemption question"
                                                                                            className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-semibold text-purple-800"
                                                                                        >
                                                                                            65+
                                                                                        </span>
                                                                                    )}
                                                                                    {question.isStateSpecific && (
                                                                                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                                                                                            State
                                                                                        </span>
                                                                                    )}
                                                                                </span>
                                                                                <span className="block text-sm font-semibold text-gray-900">
                                                                                    {question.question}
                                                                                </span>
                                                                            </span>
                                                                        </button>
                                                                    </h3>

                                                                    <div
                                                                        id={`question-answers-${question.id}`}
                                                                        hidden={!isQuestionExpanded}
                                                                        className="border-t border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-3"
                                                                    >
                                                                        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-blue-900">
                                                                            Accepted Answers
                                                                        </p>
                                                                        {question.isStateSpecific && !userState && (
                                                                            <p className="mb-2 rounded-lg border border-amber-200 bg-amber-50 p-2 text-xs text-amber-800">
                                                                                Please select your state above to see state-specific answers.
                                                                            </p>
                                                                        )}
                                                                        {metadataAnswers.length > 0 && (
                                                                            <div className="mb-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                                                                                <div className="space-y-1.5">
                                                                                    {metadataAnswers.map((meta, index) => {
                                                                                        if (meta.startsWith("__META_SUMMARY__")) {
                                                                                            return (
                                                                                                <p key={index} className="font-semibold">
                                                                                                    {meta.replace("__META_SUMMARY__", "")}
                                                                                                </p>
                                                                                            );
                                                                                        }
                                                                                        if (meta.startsWith("__META_INFO__")) {
                                                                                            const nextMeta = metadataAnswers[index + 1];
                                                                                            const url = nextMeta?.startsWith("__META_LINK__")
                                                                                                ? nextMeta.replace("__META_LINK__", "")
                                                                                                : null;
                                                                                            return (
                                                                                                <p key={index}>
                                                                                                    ℹ️ {meta.replace("__META_INFO__", "")}{" "}
                                                                                                    {url && (
                                                                                                        <Link href={url} target="_blank" rel="noopener noreferrer" className="break-all font-semibold text-amber-900 underline">
                                                                                                            {url}
                                                                                                        </Link>
                                                                                                    )}
                                                                                                </p>
                                                                                            );
                                                                                        }
                                                                                        if (meta.startsWith("__META_LINK__")) {
                                                                                            if (metadataAnswers[index - 1]?.startsWith("__META_INFO__")) return null;
                                                                                            const url = meta.replace("__META_LINK__", "");
                                                                                            return (
                                                                                                <p key={index}>
                                                                                                    <Link href={url} target="_blank" rel="noopener noreferrer" className="break-all font-semibold text-amber-900 underline">
                                                                                                        {url}
                                                                                                    </Link>
                                                                                                </p>
                                                                                            );
                                                                                        }
                                                                                        if (meta.startsWith("__META_DATE__")) {
                                                                                            return <p key={index}>📅 {meta.replace("__META_DATE__", "")}</p>;
                                                                                        }
                                                                                        if (meta.startsWith("__META_HEADER__")) {
                                                                                            return (
                                                                                                <p key={index} className="mt-1.5 border-t border-amber-300 pt-1.5 font-semibold">
                                                                                                    {meta.replace("__META_HEADER__", "")}
                                                                                                </p>
                                                                                            );
                                                                                        }
                                                                                        return null;
                                                                                    })}
                                                                                </div>
                                                                            </div>
                                                                        )}
                                                                        <ul className="space-y-1.5">
                                                                            {regularAnswers.map((answer, index) => (
                                                                                <li key={index} className="flex items-start gap-2 text-sm text-gray-900">
                                                                                    <span aria-hidden="true" className="text-base font-bold text-blue-600">•</span>
                                                                                    <span>{answer}</span>
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                        {question.referenceNote && (
                                                                            <p className="mt-3 rounded-lg border border-sky-200 bg-sky-50 p-2 text-xs text-sky-900">
                                                                                Note: {question.referenceNote.text}{" "}
                                                                                <Link href={question.referenceNote.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                                                                                    {question.referenceNote.url}
                                                                                </Link>
                                                                            </p>
                                                                        )}
                                                                    </div>
                                                                </article>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </section>
                    );
                })}
            </div>

            <nav aria-label="Civics pages" className="print-hidden mt-10 flex flex-wrap justify-center gap-5 border-t border-gray-300 pt-6">
                <Link href="/" className="font-semibold text-blue-700 underline">Return to home</Link>
                <Link href="/civics" className="font-semibold text-blue-700 underline">Take the interactive civics quiz</Link>
            </nav>
        </section>
    );
}
