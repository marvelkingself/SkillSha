import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import QuizEngine from "@/components/tools/exams/QuizEngine";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "prompt-engineering-quiz";
const TITLE = "Prompt Engineering Quiz: Test How Well You Prompt";
const DESC = "Free prompt engineering quiz with 120+ original MCQs and real-world scenarios on role prompting, few-shot, chain-of-thought, output formatting, hallucinations and prompt evaluation – with explanations and personalised study tips.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Prompt Engineering Quiz by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="AI skills · Prompt engineering" description={DESC}
      intro={<p><b>Prompt engineering is the practice of writing clear instructions, context, examples and output formats so that an AI language model produces useful, reliable answers.</b> This quiz checks how well you do it with more than 120 original questions across 11 topics, many of them real-world scenarios where you pick the better prompt. Choose beginner, intermediate or advanced, take it timed or untimed, and get explanations, a topic breakdown and study suggestions for your weak areas.</p>}
      tool={<QuizEngine quiz="prompt" />}
      faqs={[
        { q: "What is prompt engineering?", a: "Prompt engineering is designing the input you give an AI model – the task, context, constraints, examples and desired output format – so that the response is accurate, relevant and in the form you need." },
        { q: "What is few-shot prompting?", a: "Few-shot prompting means including a few worked examples of input and desired output in the prompt. The examples show the model the format and the kind of answer you expect." },
        { q: "What is chain-of-thought prompting?", a: "Chain-of-thought prompting asks the model to work through intermediate reasoning steps before giving a final answer. It often helps on multi-step problems, but the reasoning can still contain mistakes, so important answers should be checked." },
        { q: "How can I reduce AI hallucinations with prompts?", a: "Give the model the source material to answer from, ask it to say when the answer is not in the sources, request citations to the provided text, and verify important facts yourself. Prompts reduce hallucinations but cannot remove them completely." },
        { q: "Who is this quiz for?", a: "Students, developers, marketers, analysts and anyone who uses AI assistants at work. Beginner questions need no technical background; advanced questions cover evaluation and structured prompting." },
      ]}>
      <Note>The quiz tests general, vendor-neutral prompting practices. Different AI models respond differently, so always test prompts on the model you actually use.</Note>
      <Section title="How do I take the prompt engineering quiz?">
        <Steps items={["Choose a level (beginner, intermediate, advanced or mixed) and the topics you want.", "Pick the number of questions and a timer, or no timer.", "Use practice mode to see explanations immediately, or exam mode to see results at the end.", "Read your topic breakdown and the 'What to study next' recommendations.", "Retry only the questions you missed, or retake with new questions."]} />
      </Section>
      <Section title="What does a good prompt contain?">
        <p>A useful structure for most tasks is: <b>role</b> (optional), <b>task</b>, <b>context</b>, <b>constraints</b>, <b>output format</b> and <b>examples</b>.</p>
        <Formula>Weak: &quot;Write about our product.&quot;</Formula>
        <Formula>Better: &quot;You are writing for first-time buyers. Write a 120-word product description of the attached phone specs. Use plain English, mention battery life and price, avoid superlatives, and end with one call to action.&quot;</Formula>
        <p>The second prompt states the audience, the source material, the length, what to include, what to avoid and how to finish – so there is far less guessing.</p>
      </Section>
      <Section title="Practical prompt engineering techniques">
        <ul className="list-disc pl-5 space-y-1.5">
          <li><b>Separate instructions from data</b> with headings, quotes or tags so the model does not confuse the two.</li>
          <li><b>Show, don&apos;t only tell:</b> two or three varied examples (few-shot) fix the format faster than long descriptions.</li>
          <li><b>Ask for structure</b> – a JSON schema, table columns or numbered steps – when the output will be used by code or compared.</li>
          <li><b>Ask for reasoning on hard problems</b>, then check the final answer independently.</li>
          <li><b>Ground answers</b> in provided documents and allow &quot;I don&apos;t know&quot; to reduce hallucinations.</li>
          <li><b>Evaluate changes</b> on a fixed set of test inputs with a simple rubric, changing one thing at a time.</li>
        </ul>
      </Section>
      <Section title="Related tools">
        <p>Put your prompting to work with the <Link href="/tools/ai-resume-builder" className={a}>AI Resume Builder</Link> and the <Link href="/tools/ai-interview-preparation" className={a}>AI Interview Preparation</Link> tool.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "Wei et al. (2022), Chain-of-Thought Prompting Elicits Reasoning in Large Language Models – arXiv:2201.11903", href: "https://arxiv.org/abs/2201.11903" },
        { label: "Brown et al. (2020), Language Models are Few-Shot Learners – arXiv:2005.14165", href: "https://arxiv.org/abs/2005.14165" },
        { label: "OpenAI – Prompt engineering guide", href: "https://platform.openai.com/docs/guides/prompt-engineering" },
        { label: "Google – Prompt design strategies for the Gemini API", href: "https://ai.google.dev/gemini-api/docs/prompting-strategies" },
      ]} />
    </ToolPageShell>
  );
}
