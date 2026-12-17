import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Sources } from "@/components/tools/shared/ToolPageShell";
import ImageToText from "@/components/tools/ocr/ImageToText";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "image-to-text";
const TITLE = "Image to Text: Copy Words From Any Picture";
const DESC = "Free image to text (OCR) converter that runs in your browser: upload, drag, or paste JPG, PNG or WebP images, rotate and crop, choose English, Hindi, Marathi, Tamil, Bengali, Gujarati and more, then edit, copy or download the text. Images are never uploaded.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Image to Text OCR by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

const tips = [
  ["Sharp & bright", "Hold the camera steady, avoid shadows and glare."],
  ["Upright", "Rotate sideways photos before extracting."],
  ["Crop tight", "Crop to the paragraph you need – less noise, better accuracy."],
  ["Right language", "Pick the script in the image; use English + Hindi for mixed text."],
];

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="OCR · Runs in your browser" description={DESC} appCategory="UtilitiesApplication"
      intro={<p><b>To copy text from an image, drop or paste the picture below, pick the language, and click Extract text</b> – the words appear in an editable box you can copy or save as a .txt file. Recognition uses the open-source Tesseract OCR engine running entirely in your browser, so your images are never uploaded to or stored on any server.</p>}
      tool={<ImageToText />}
      faqs={[
        { q: "How do I convert an image to text for free?", a: "Upload, drag-and-drop or paste (Ctrl/⌘+V) a JPG, PNG or WebP image, choose the language, and click Extract text. Edit the result, then copy it or download a .txt file." },
        { q: "Are my images uploaded or stored?", a: "No. The image is read and processed inside your browser. Only the OCR engine and language model files are downloaded from a public CDN the first time you use a language; your image never leaves your device." },
        { q: "Which languages are supported?", a: "English, Hindi, English + Hindi, Marathi, Bengali, Tamil, Telugu, Gujarati, Kannada, Malayalam, Punjabi (Gurmukhi), Odia, Urdu, Sanskrit, Nepali, French, German, Spanish and Arabic – all languages with official Tesseract models. Accuracy for Indian scripts is usually lower than for English." },
        { q: "Can it read handwriting?", a: "Not reliably. Tesseract is designed for printed text. Neat block handwriting may partly work, but cursive usually fails." },
        { q: "What does the confidence score mean?", a: "It is Tesseract's average certainty for the recognised words (0–100%). Above 80% is usually good; below 60% means the image is likely blurry, small, skewed or in a different language, so check every line." },
        { q: "Why is my extracted text wrong or empty?", a: "Common causes are low resolution, blur, glare, rotated images, decorative fonts, busy backgrounds or the wrong language. Crop to the text, rotate it upright, use a sharper photo and pick the correct language." },
        { q: "Can I extract text from several images at once?", a: "Yes. Add multiple images to the queue and click Extract all. Download .txt saves the text of every processed image, separated by file name." },
        { q: "Does it work with PDFs or screenshots?", a: "Screenshots work well because the text is sharp. PDFs are not accepted directly – take a screenshot of the page or export it as PNG first." },
      ]}>
      <Note><b>Privacy:</b> images are processed in your browser and never uploaded or stored by Skillsha. OCR output can contain mistakes – always proofread before using it for anything important.</Note>

      <Section title="How do I use the image to text converter?">
        <Steps items={["Drop images on the box, click Choose images, or paste a screenshot with Ctrl/⌘+V.", "Select an image in the queue; rotate it 90° until the text is upright.", "Click Crop and drag a rectangle around the text you need (optional).", "Choose the language of the text, then click Extract text (or Extract all).", "Edit the text, check the confidence badge, then Copy or Download .txt."]} />
      </Section>

      <Section title="How does OCR turn a picture into text?">
        <p>Optical character recognition (OCR) finds lines of text in the image, splits them into words and characters, and uses a trained neural network (Tesseract&apos;s LSTM model) to predict each character. This tool first applies your rotation and crop, upscales small images and places them on a white background, then passes the result to Tesseract. Line breaks from the original layout are preserved in the output.</p>
      </Section>

      <Section title="What gives the best OCR accuracy?">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {tips.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-zinc-200 dark:border-white/10 p-4"><b className="text-brand-orange">{t}</b><p className="text-[14px] mt-1">{d}</p></div>
          ))}
        </div>
      </Section>

      <Section title="Example: copying notes from a screenshot">
        <p>A screenshot of a printed paragraph (black text on white, about 20 px font) typically returns near-exact text with confidence above 85%. A phone photo of a notice board taken at an angle may return 50–70% confidence with some wrong characters – rotating, cropping to the paragraph and retaking the photo straight-on usually fixes it.</p>
      </Section>

      <Section title="What are the limitations?">
        <ul className="list-disc pl-5 space-y-1">
          <li>Handwriting, stylised fonts, curved text and complex tables are not reliably recognised.</li>
          <li>Column layouts may be read in the wrong order; crop one column at a time.</li>
          <li>The first run of each language downloads its model (a few MB), so an internet connection is needed once.</li>
          <li>Very large images can be slow on older phones.</li>
        </ul>
      </Section>

      <Section title="Related tools">
        <p>Practise coding in the <Link href="/tool/javascript-online-compiler" className={a}>JavaScript online compiler</Link>, verify job offers with the <Link href="/tool/fake-offer-letter-checker" className={a}>fake offer letter checker</Link>, or browse all <Link href="/tool" className={a}>Skillsha tools</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "Tesseract OCR – official project", href: "https://github.com/tesseract-ocr/tesseract" },
        { label: "Tesseract language data (tessdata)", href: "https://github.com/tesseract-ocr/tessdata" },
        { label: "tesseract.js – browser OCR library", href: "https://github.com/naptha/tesseract.js" },
      ]} />
    </ToolPageShell>
  );
}
