"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { CIVICS_QUESTIONS, SECTION_OPTIONS, SUBSECTION_MAP, US_STATES } from "../../../data/civics-data";
import { getAnswersForQuestion } from "../utils";

export default function AllQuestionsClient() {
    const [userState, setUserState] = useState("");
    const questionsRef = useRef<HTMLDivElement>(null);

    function setAllExpanded(expanded: boolean) {
        questionsRef.current?.querySelectorAll("details").forEach((details) => {
            details.open = expanded;
        });
    }

    return (
        <section className="all-questions-page mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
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
                        onClick={() => setAllExpanded(true)}
                        className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
                    >
                        Expand All
                    </button>
                    <button
                        type="button"
                        onClick={() => setAllExpanded(false)}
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

            <div ref={questionsRef} className="space-y-8">
                {SECTION_OPTIONS.map((section) => {
                    const sectionQuestions = CIVICS_QUESTIONS.filter((question) => question.section === section);

                    return (
                        <section key={section} aria-labelledby={`section-${section}`} className="rounded-xl border-2 border-gray-300 bg-white shadow-sm">
                            <details>
                                <summary className="cursor-pointer p-5">
                                    <h2 id={`section-${section}`} className="inline text-2xl font-bold text-gray-900">
                                        {section}
                                    </h2>
                                    <span className="ml-3 text-sm text-gray-600">
                                        {sectionQuestions.length} questions
                                    </span>
                                </summary>
                                <div className="space-y-6 border-t border-gray-200 p-5">
                                    {SUBSECTION_MAP[section].map((subsection) => {
                                        const questions = sectionQuestions.filter((question) => question.subsection === subsection);
                                        if (questions.length === 0) return null;

                                        return (
                                            <details key={subsection} className="rounded-lg border border-gray-200">
                                                <summary className="cursor-pointer bg-indigo-50 p-4 font-semibold text-indigo-900">
                                                    {subsection}
                                                    <span className="ml-2 text-sm font-normal text-gray-600">
                                                        {questions.length} questions
                                                    </span>
                                                </summary>
                                                <div className="space-y-3 border-t border-gray-200 p-4">
                                                    {questions.map((question) => {
                                                        const answers = question.isStateSpecific && !userState
                                                            ? ["Answers vary by state. Select your state above to see the current answer."]
                                                            : getAnswersForQuestion(question, userState);
                                                        const acceptedAnswers = answers.filter((answer) => !answer.startsWith("__META_"));
                                                        const notes = answers
                                                            .filter((answer) => answer.startsWith("__META_"))
                                                            .map((answer) => answer.replace(/^__META_[A-Z]+__/, ""));

                                                        return (
                                                            <article key={question.id} className="rounded-lg border border-gray-200 p-4">
                                                                <h3 className="text-base font-semibold text-gray-900">
                                                                    <span className="mr-2 text-gray-500">#{question.id}</span>
                                                                    {question.question}
                                                                    {question.isFor65Plus && (
                                                                        <span className="ml-2 inline-block rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-900">
                                                                            65/20 exemption (*)
                                                                        </span>
                                                                    )}
                                                                </h3>
                                                                {question.isStateSpecific && (
                                                                    <p className="mt-2 text-sm text-amber-800">
                                                                        State-specific answer; check USCIS for the official currently serving.
                                                                    </p>
                                                                )}
                                                                <details className="mt-2">
                                                                    <summary className="cursor-pointer font-medium text-blue-800">
                                                                        Accepted answers
                                                                    </summary>
                                                                    <ul className="mt-2 list-disc space-y-1 pl-6 text-gray-800">
                                                                        {acceptedAnswers.map((answer, index) => (
                                                                            <li key={index}>{answer}</li>
                                                                        ))}
                                                                    </ul>
                                                                    {notes.length > 0 && (
                                                                        <ul className="mt-2 list-disc pl-6 text-sm text-gray-700">
                                                                            {notes.map((note, index) => <li key={index}>{note}</li>)}
                                                                        </ul>
                                                                    )}
                                                                    {question.referenceNote && (
                                                                        <p className="mt-3 text-sm text-gray-700">
                                                                            {question.referenceNote.text}{" "}
                                                                            <Link href={question.referenceNote.url} target="_blank" rel="noopener noreferrer" className="underline">
                                                                                Official reference
                                                                            </Link>
                                                                        </p>
                                                                    )}
                                                                </details>
                                                            </article>
                                                        );
                                                    })}
                                                </div>
                                            </details>
                                        );
                                    })}
                                </div>
                            </details>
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
