import { COURSES_DATA, COURSE_SLUG_MAP, getCourseIdBySlug, getCourseSlugById, getCourseAndCityFromSlug } from "@/data/courses";
import { CITIES_LIST } from "@/data/cities";
import { notFound, permanentRedirect } from "next/navigation";
import CourseDetailClient from "@/components/CourseDetailClient";
import { getAnalyticsCityData } from "@/data/data-analytics-course";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const paths: Array<{ slug: string }> = [];

  // 1. Core course pages
  Object.keys(COURSES_DATA).forEach((id) => {
    paths.push({ slug: getCourseSlugById(id) });
  });

  // 2. Localized city course pages
  Object.keys(COURSES_DATA).forEach((id) => {
    CITIES_LIST.forEach((city) => {
      paths.push({ slug: getCourseSlugById(id, city.slug) });
    });
  });

  return paths;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const id = getCourseIdBySlug(slug);
  const data = id ? COURSES_DATA[id] : null;
  if (!data) {
    return {
      title: "Course Not Found | SkillSha",
    };
  }

  const rawMetadata = await (async (): Promise<Metadata> => {
    // Data Analytics Course with Gen AI
    if (id === "data-analytics-with-gen-ai") {
      const { city: citySlug } = getCourseAndCityFromSlug(slug);
      const isCity = !!citySlug;
      const cityAnalytics = getAnalyticsCityData(citySlug);
      const title = isCity
        ? `Data Analytics Course in ${cityAnalytics.city} with Gen AI | Skillsha`
        : "Data Analytics Course with Gen AI | 100% Placement Support | SkillSha";
      const description = isCity
        ? `Skillsha Data Analytics with Gen AI course in ${cityAnalytics.city} runs for 6-7 months with dedicated career and placement assistance. Enroll now for top-tier analytics.`
        : "Master Data Analytics with Generative AI. 6-7 Months comprehensive program with 150+ hours of content, 90+ live sessions, 15+ tools, real-world capstone projects, and dedicated career and placement assistance.";
      const keywords = isCity
        ? `data analytics course in ${cityAnalytics.city.toLowerCase()}, data analytics training in ${cityAnalytics.city.toLowerCase()}, data analytics course in ${cityAnalytics.city.toLowerCase()} with placement, data analyst course in ${cityAnalytics.city.toLowerCase()}, Gen AI for data analytics`
        : "data analytics course with gen ai, data analytics training, data analytics certification, learn sql power bi python, generative ai data analytics, SkillSha";

      return {
        title,
        description,
        keywords,
        alternates: {
          canonical: `https://skillsha.com/course/${slug}`,
          languages: {
            en: `https://skillsha.com/course/${slug}`,
            "x-default": `https://skillsha.com/course/${slug}`,
          },
        },
        robots: {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
        other: {
          "content-language": "en",
          author: "SkillSha",
          publisher: "SkillSha",
          "theme-color": "#0F172A",
          "msapplication-TileColor": "#0F172A",
        },
        openGraph: {
          type: "website",
          siteName: "SkillSha",
          title,
          description: `Master data analytics and Gen AI in ${cityAnalytics.city} with live sessions and career support from Skillsha.`,
          url: `https://skillsha.com/course/${slug}`,
          images: [
            {
              url: "https://skillsha.com/files/logo-icon.png",
              width: 512,
              height: 512,
              alt: `Data Analytics Course in ${cityAnalytics.city} with Gen AI student learning analytics at Skillsha`,
            },
          ],
          locale: "en_IN",
          alternateLocale: ["en_US"],
        },
        twitter: {
          card: "summary_large_image",
          title,
          description: `Master data analytics and Gen AI in ${cityAnalytics.city} with live sessions and career support from Skillsha.`,
          images: ["https://skillsha.com/files/logo-icon.png"],
        },
      };
    }

    // 1. Noida Special Case
    if (slug === "digital-marketing-course-in-noida-with-gen-ai") {
      return {
        title: "Digital Marketing Course in Noida with Gen AI | 100% Job Placement Support | SkillSha",
        description: "Master digital marketing with Generative AI in Noida. Learn SEO, Google & Meta Ads, content marketing, email automation, and analytics using ChatGPT, Claude & Midjourney. 24-week live/self-paced course with 12+ real projects, GitHub portfolio, and 100% placement support in NCR.",
        keywords: "digital marketing course in noida, digital marketing course with Gen AI noida, digital marketing certification noida, SEO training noida, Google Ads course noida, Meta Ads course noida, AI marketing tools noida, digital marketing institute Sector 62, SkillSha Noida",
        alternates: {
          canonical: "https://skillsha.com/course/digital-marketing-course-in-noida-with-gen-ai",
          languages: {
            "en": "https://skillsha.com/course/digital-marketing-course-in-noida-with-gen-ai",
            "x-default": "https://skillsha.com/course/digital-marketing-course-in-noida-with-gen-ai",
          }
        },
        robots: {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1
          }
        },
        other: {
          "content-language": "en",
          "author": "SkillSha",
          "publisher": "SkillSha",
          "theme-color": "#0F172A",
          "msapplication-TileColor": "#0F172A",
        },
        openGraph: {
          type: "website",
          siteName: "SkillSha",
          title: "Digital Marketing Course in Noida with Gen AI | Certification Training | SkillSha",
          description: "Master digital marketing with Generative AI in Noida. Learn SEO, Google & Meta Ads, content marketing, email automation, and analytics using ChatGPT, Claude & Midjourney. 24-week course with 12+ real projects and placement support in NCR.",
          url: "https://skillsha.com/course/digital-marketing-course-in-noida-with-gen-ai",
          images: [
            {
              url: "https://skillsha.com/files/logo-icon.png",
              width: 512,
              height: 512,
              alt: "SkillSha - Digital Marketing with Gen AI Course in Noida",
            }
          ],
          locale: "en_IN",
          alternateLocale: ["en_US"]
        },
        twitter: {
          card: "summary_large_image",
          title: "Digital Marketing Course in Noida with Gen AI | SkillSha",
          description: "Learn SEO, Google & Meta Ads, content marketing, email automation and analytics powered by Generative AI in Noida. 24-week live or self-paced course with real projects and placement support.",
          images: ["https://skillsha.com/files/logo-icon.png"],
        }
      };
    }

    // 2. Digital Marketing Flagship Special Case
    if (slug === "digital-marketing-course-with-gen-ai" || slug === "digital-marketing-course") {
      return {
        title: "Digital Marketing Course with Gen AI | Certification Training | SkillSha",
        description: "Master digital marketing with Generative AI. Learn SEO, Google & Meta Ads, content marketing, email automation, and analytics using ChatGPT, Claude & Midjourney. 24-week live/self-paced course with 12+ real projects, GitHub portfolio, and placement support.",
        keywords: "digital marketing course, digital marketing course with Gen AI, generative AI marketing course, digital marketing certification, SEO training, Google Ads course, Meta Ads course, AI marketing tools, ChatGPT for marketing, marketing automation course, SkillSha digital marketing",
        alternates: {
          canonical: "https://skillsha.com/course/digital-marketing-course-with-gen-ai",
          languages: {
            "en": "https://skillsha.com/course/digital-marketing-course-with-gen-ai",
            "x-default": "https://skillsha.com/course/digital-marketing-course-with-gen-ai",
          }
        },
        robots: {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1
          }
        },
        other: {
          "content-language": "en",
          "author": "SkillSha",
          "publisher": "SkillSha",
          "theme-color": "#0F172A",
          "msapplication-TileColor": "#0F172A",
        },
        openGraph: {
          type: "website",
          siteName: "SkillSha",
          title: "Digital Marketing Course with Gen AI | Certification Training | SkillSha",
          description: "Master digital marketing with Generative AI. Learn SEO, Google & Meta Ads, content marketing, email automation, and analytics using ChatGPT, Claude & Midjourney. 24-week course with 12+ real projects and placement support.",
          url: "https://skillsha.com/course/digital-marketing-course-with-gen-ai",
          images: [
            {
              url: "https://skillsha.com/files/logo-icon.png",
              width: 512,
              height: 512,
              alt: "SkillSha - Digital Marketing with Gen AI Course",
            }
          ],
          locale: "en_IN",
          alternateLocale: ["en_US"]
        },
        twitter: {
          card: "summary_large_image",
          title: "Digital Marketing Course with Gen AI | SkillSha",
          description: "Learn SEO, Google & Meta Ads, content marketing, email automation and analytics powered by Generative AI. 24-week live or self-paced course with real projects and placement support.",
          images: ["https://skillsha.com/files/logo-icon.png"],
        }
      };
    }

    // SEO Course in Noida with Gen AI (content doc v1.0, 10 Dec 2026)
    if (slug === "seo-course-with-gen-ai-in-noida") {
      const title = "SEO Course in Noida with Gen AI & Paid Internship | SkillSha";
      const description = "Learn SEO, AI search (AEO/GEO) and Gen AI workflows in a 3–4 month SkillSha course in Noida with projects, paid internship and placement assistance.";
      return {
        title: { absolute: title },
        description,
        keywords: "SEO course in Noida, SEO training in Noida, SEO course with Gen AI, best SEO course in Noida, SEO course with placement, SEO course with internship, SEO course fees in Noida, SEO course syllabus, SEO course duration, SEO course for beginners, technical SEO course, local SEO course Noida, AI SEO course, SEO certification course Noida, SEO training institute near me",
        alternates: { canonical: "https://skillsha.com/course/seo-course-with-gen-ai-in-noida" },
        robots: {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
        },
        other: { "author": "SkillSha", "publisher": "SkillSha", "theme-color": "#0F172A" },
        openGraph: {
          type: "website",
          siteName: "SkillSha",
          title,
          description,
          url: "https://skillsha.com/course/seo-course-with-gen-ai-in-noida",
          images: [{ url: "https://skillsha.com/files/logo-icon.png", width: 512, height: 512, alt: "SkillSha logo" }],
          locale: "en_IN"
        },
        // Logo is the only verified image (512x512). Switch to summary_large_image once a 1200x630 course image exists.
        twitter: {
          card: "summary",
          title,
          description: "SEO, AI search (AEO/GEO) and Gen AI workflows in a 3–4 month course in Noida, with paid internship and placement assistance.",
          images: [{ url: "https://skillsha.com/files/logo-icon.png", alt: "SkillSha logo" }]
        }
      };
    }

    // Performance Marketing Course in Noida
    if (slug === "performance-marketing-course-in-noida") {
      const title = "Performance Marketing Course in Noida with Internship | SkillSha";
      const description = "Master performance marketing in Noida with Mr. Ibaad. Learn Google Ads, Meta Ads, GTM tracking, GA4, CRO, and Looker Studio. 24-week course with real ad budgets, live internship, and 100% placement support in NCR.";
      const keywords = "performance marketing course in noida, google ads course noida, meta ads training noida, performance marketing institute noida, sem course noida, conversion tracking gtm course noida, media buyer training noida, performance marketing internship noida, SkillSha Noida";

      return {
        title,
        description,
        keywords,
        alternates: {
          canonical: "https://skillsha.com/course/performance-marketing-course-in-noida",
          languages: {
            "en": "https://skillsha.com/course/performance-marketing-course-in-noida",
            "x-default": "https://skillsha.com/course/performance-marketing-course-in-noida",
          }
        },
        robots: {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1
          }
        },
        other: {
          "content-language": "en",
          "author": "SkillSha",
          "publisher": "SkillSha",
          "theme-color": "#0F172A",
          "msapplication-TileColor": "#0F172A",
        },
        openGraph: {
          type: "website",
          siteName: "SkillSha",
          title,
          description: "Master performance marketing in Noida with Mr. Ibaad. Real ad budgets, Google & Meta Ads, GTM tracking, Looker Studio, and included internship.",
          url: "https://skillsha.com/course/performance-marketing-course-in-noida",
          images: [
            {
              url: "https://skillsha.com/files/logo-icon.png",
              width: 512,
              height: 512,
              alt: "SkillSha - Performance Marketing Course in Noida with Internship",
            }
          ],
          locale: "en_IN",
          alternateLocale: ["en_US"]
        },
        twitter: {
          card: "summary_large_image",
          title,
          description: "Master performance marketing in Noida. Real ad spend, Google Ads, Meta Ads, GTM, GA4, and included internship with placement support.",
          images: ["https://skillsha.com/files/logo-icon.png"],
        }
      };
    }

    // 3. Dynamic Metadata for any other flagship courses
    if (data.flagshipContent) {
      const title = `${data.title} Course with Gen AI | Certification Training | SkillSha`;
      const description = `Master ${data.title.toLowerCase()} with Generative AI. Learn ${data.typewriter.slice(0, 3).join(", ")}, and analytics using ChatGPT, Claude & Midjourney. Live/self-paced course with real projects, GitHub portfolio, and placement support.`;
      const keywords = `${data.title.toLowerCase()} course, ${data.title.toLowerCase()} course with Gen AI, generative AI ${data.title.toLowerCase()} course, ${data.title.toLowerCase()} certification, AI ${data.title.toLowerCase()} tools, SkillSha ${data.title.toLowerCase()}`;
      return {
        title,
        description,
        keywords,
        alternates: {
          canonical: `https://skillsha.com/course/${slug}`,
          languages: {
            "en": `https://skillsha.com/course/${slug}`,
            "x-default": `https://skillsha.com/course/${slug}`,
          }
        },
        robots: {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1
          }
        },
        other: {
          "content-language": "en",
          "author": "SkillSha",
          "publisher": "SkillSha",
          "theme-color": "#0F172A",
          "msapplication-TileColor": "#0F172A",
        },
        openGraph: {
          type: "website",
          siteName: "SkillSha",
          title,
          description,
          url: `https://skillsha.com/course/${slug}`,
          images: [
            {
              url: "https://skillsha.com/files/logo-icon.png",
              width: 512,
              height: 512,
              alt: `SkillSha - ${data.title} with Gen AI Course`,
            }
          ],
          locale: "en_IN",
          alternateLocale: ["en_US"]
        },
        twitter: {
          card: "summary_large_image",
          title,
          description,
          images: ["https://skillsha.com/files/logo-icon.png"],
        }
      };
    }

    // 4. Default Fallback
    return {
      title: `${data.title} Certification | SkillSha`,
      description: data.description,
      alternates: {
        canonical: `https://skillsha.com/course/${slug}`,
        languages: {
          "en": `https://skillsha.com/course/${slug}`,
          "x-default": `https://skillsha.com/course/${slug}`,
        }
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1
        }
      },
      openGraph: {
        type: "website",
        siteName: "SkillSha",
        title: `${data.title} Certification | SkillSha`,
        description: data.description,
        url: `https://skillsha.com/course/${slug}`,
        images: [
          {
            url: "https://skillsha.com/files/logo-icon.png",
            width: 512,
            height: 512,
            alt: `SkillSha - ${data.title}`,
          }
        ],
        locale: "en_IN",
        alternateLocale: ["en_US"]
      },
      twitter: {
        card: "summary_large_image",
        title: `${data.title} Certification | SkillSha`,
        description: data.description,
        images: ["https://skillsha.com/files/logo-icon.png"],
      }
    };
  })();

  return rawMetadata;
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  // Ghaziabad city pages were retired; send old URLs to the Noida page.
  if (slug.includes("ghaziabad")) permanentRedirect(`/course/${slug.replace("ghaziabad", "noida")}`);
  const { id, city } = getCourseAndCityFromSlug(slug);
  const data = id ? COURSES_DATA[id] : null;
  const cityInfo = city ? CITIES_LIST.find((c) => c.slug === city) : undefined;

  if (!id || !data) {
    notFound();
  }

  // Special Handler: Data Analytics with Gen AI (City Blueprint Page)
  if (id === "data-analytics-with-gen-ai") {
    const cityAnalytics = getAnalyticsCityData(city);
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": `Data Analytics Course in ${cityAnalytics.city} with Gen AI`,
      "description": `Comprehensive 6-7 months Data Analytics with Gen AI course for learners in ${cityAnalytics.city} featuring 150+ hours of content, 90+ live sessions, 15+ tools, and dedicated career and placement assistance.`,
      "provider": {
        "@type": "EducationalOrganization",
        "name": "Skillsha",
        "url": "https://skillsha.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "D-34, Sector - 2, Near Noida Sector 16 and 15 Metro Station",
          "addressLocality": "Noida",
          "addressRegion": "Uttar Pradesh",
          "postalCode": "201301",
          "addressCountry": "IN"
        }
      },
      "offers": {
        "@type": "Offer",
        "price": "25370",
        "priceCurrency": "INR",
        "category": "Paid",
        "availability": "https://schema.org/InStock",
        "url": `https://skillsha.com/course/${slug}`
      },
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": cityAnalytics.isNoidaCentre ? "Blended" : "Online",
        "courseWorkload": "PT150H",
        "duration": "P7M"
      }
    };

    const orgSchema = {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "Skillsha",
      "url": "https://skillsha.com",
      "logo": "https://skillsha.com/files/logo-icon.png",
      "telephone": ["+91 73030 82191", "+91 80907 25049"],
      "email": "info@skillsha.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "D-34, Sector - 2, Near Noida Sector 16 and 15 Metro Station",
        "addressLocality": "Noida",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "201301",
        "addressCountry": "IN"
      }
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://skillsha.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Courses",
          "item": "https://skillsha.com/courses"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": `Data Analytics Course in ${cityAnalytics.city} with Gen AI`,
          "item": `https://skillsha.com/course/${slug}`
        }
      ]
    };

    const webPageSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": `Data Analytics Course in ${cityAnalytics.city} with Gen AI | Skillsha`,
      "url": `https://skillsha.com/course/${slug}`,
      "description": `Skillsha Data Analytics with Gen AI course in ${cityAnalytics.city} runs for 6-7 months with dedicated career and placement assistance. Enroll now for top-tier analytics.`,
      "author": {
        "@type": "Person",
        "name": "Mr. Gufran"
      },
      "reviewedBy": {
        "@type": "Person",
        "name": "Mr. Irshad Khan",
        "jobTitle": "Technical Reviewer at Skillsha"
      },
      "dateModified": "2026-10-06"
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the Data Analytics with Gen AI course at Skillsha?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The Data Analytics with Gen AI course is a 6-7 months comprehensive training program. It provides 150+ hours of content across 90+ live sessions covering Excel, SQL, Python, Power BI, and generative AI. Learners build portfolio projects and receive dedicated career and placement assistance."
          }
        },
        {
          "@type": "Question",
          "name": `What is the fee of the data analytics course in ${cityAnalytics.city}?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `The course fee is ₹21,500 plus 18% GST, totaling ₹25,370. This comprehensive tuition covers all 150+ hours of content, 90+ live sessions, project evaluations, and dedicated career and placement assistance. Flexible monthly installment plans are available starting at ₹4,622 per month for six months. Fee verified by Admin Department, reviewed 6 October 2026.`
          }
        },
        {
          "@type": "Question",
          "name": `Is EMI available for the data analytics course in ${cityAnalytics.city}?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `Yes, monthly EMI options are available starting at ₹4,622 per month for six months. Learners can divide the total tuition of ₹25,370 into manageable installments rather than paying upfront. Specific installment terms and payment schedules are confirmed during enrollment. Fee verified by Admin Department, reviewed 6 October 2026.`
          }
        },
        {
          "@type": "Question",
          "name": `How long is the data analytics course in ${cityAnalytics.city}?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `The program duration is 6-7 months of comprehensive interactive learning. During this period, students complete 150+ hours of content delivered through 90+ live sessions. The structured schedule allows college students and working professionals to balance training commitments alongside their daily routines effectively.`
          }
        },
        {
          "@type": "Question",
          "name": `Does Skillsha have a centre in ${cityAnalytics.city}?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": cityAnalytics.q5Answer
          }
        },
        {
          "@type": "Question",
          "name": "Do I need coding knowledge to join?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No prior coding knowledge or technical programming background is required to enroll. The curriculum begins with fundamental spreadsheet formulas and introductory SQL queries before gradually progressing to Python scripting. All you need is a laptop, stable internet connection, basic mathematics familiarity, and a willingness to practice analytical concepts."
          }
        },
        {
          "@type": "Question",
          "name": "Which tools and software will I learn?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You will master 15+ tools and software across analysis, databases, programming, visualization, and generative AI. The curriculum covers Excel, Google Sheets, MySQL, PostgreSQL, Python, Pandas, NumPy, Matplotlib, Seaborn, Jupyter Notebook, Power BI, Tableau, Looker Studio, Git, GitHub, ChatGPT, Claude, and Gemini for end-to-end data reporting workflows."
          }
        },
        {
          "@type": "Question",
          "name": "What salary can a fresher expect after this course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A fresher data analyst in India can realistically expect a starting salary between ₹3–6 LPA. Strong freshers possessing well-documented project portfolios and sharp SQL skills can target ₹6–10 LPA, while internship stipends typically range from ₹10k–30k/month. Exact compensation depends on candidate skills, project depth, and hiring company policies."
          }
        },
        {
          "@type": "Question",
          "name": `Does Skillsha provide placement assistance for ${cityAnalytics.city} learners?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `Yes, Skillsha provides dedicated career and placement assistance to all eligible ${cityAnalytics.city} learners. Career support includes one-on-one resume reviews, GitHub portfolio optimization, mock technical interviews, and connections to corporate hiring drives across our network of 350+ hiring partners. Source: Skillsha internal placement records, reviewed 6 October 2026.`
          }
        },
        {
          "@type": "Question",
          "name": "How many live sessions and content hours are included?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The course includes 150+ hours of content and 90+ live interactive sessions. Instruction is delivered live by corporate trainers who solve realistic datasets in real time. Students participate in live discussions, ask questions directly, and work through hands-on assignments to ensure thorough comprehension of analytical tools and methods."
          }
        },
        {
          "@type": "Question",
          "name": "Who verified the information on this page?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "This page copy was written by Mr. Gufran and verified by Mr. Farman and Mr. Irshad Khan. Technical details and final checks were completed by Mr. Irshad Khan, Technical Reviewer at Skillsha. Fee details were verified by the Admin Department, and placement data was confirmed from internal placement records."
          }
        },
        {
          "@type": "Question",
          "name": "When do the next batches start?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `Skillsha launches 8+ new batches every month with convenient weekday and weekend schedule options. Batches are organized to accommodate both full-time college students and working professionals across ${cityAnalytics.city}. To confirm the immediate upcoming batch dates, connect directly with a Skillsha program advisor today.`
          }
        }
      ]
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <CourseDetailClient id={id} data={data} city={cityInfo?.name} />
      </>
    );
  }

  const isNoidaFlagship = slug === "digital-marketing-course-in-noida-with-gen-ai";
  const isDMFlagship = slug === "digital-marketing-course-with-gen-ai" || slug === "digital-marketing-course";
  const isPerformanceMarketing = slug === "performance-marketing-course-in-noida";
  const isSeoNoida = slug === "seo-course-with-gen-ai-in-noida";
  const isOtherFlagship = !isNoidaFlagship && !isDMFlagship && !isPerformanceMarketing && !isSeoNoida && !!data.flagshipContent;

  const dynamicCourseSchema = isOtherFlagship ? {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": data.certificateTitle || (data.title.includes("with Gen AI") ? data.title : `${data.title} with Gen AI`),
    "description": data.description,
    "provider": {
      "@type": "EducationalOrganization",
      "name": "SkillSha",
      "sameAs": "https://skillsha.com"
    },
    "url": `https://skillsha.com/course/${slug}`,
    "inLanguage": "en",
    "educationalCredentialAwarded": `Certificate of Completion in ${data.certificateTitle || data.title}`,
    "coursePrerequisites": "No prior coding or experience required; beginner-friendly curriculum.",
    "hasCourseInstance": [
      {
        "@type": "CourseInstance",
        "courseMode": "online",
        "courseWorkload": "PT45H",
        "duration": data.duration === "24 Weeks" ? "P24W" : "P16W",
        "instructor": data.flagshipContent?.whyChooseList?.trainers?.map((t: any) => ({
          "@type": "Person",
          "name": t.name,
          "jobTitle": t.title
        })) || []
      }
    ],
    "offers": {
      "@type": "Offer",
      "category": "Paid",
      "price": "13000",
      "priceCurrency": "INR",
      "url": `https://skillsha.com/course/${slug}`,
      "availability": "https://schema.org/InStock",
      "validFrom": "2024-01-01"
    }
  } : null;

  const dynamicFaqSchema = isOtherFlagship ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.faqs.map((faq: any) => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  } : null;

  return (
    <>
      {/* 1. Original DM Flagship Schemas */}
      {isDMFlagship && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "EducationalOrganization",
                "name": "SkillSha",
                "url": "https://skillsha.com",
                "logo": "https://skillsha.com/files/logo-icon.png",
                "description": "SkillSha is an AI-native academy offering project-based, mentor-led training programs in digital marketing, AI engineering, UI/UX design, data science, product management, algorithmic trading, and graphic design.",
                "sameAs": [
                  "https://skillsha.com/about",
                  "https://skillsha.com/placement-report"
                ]
              })
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "WebSite",
                "name": "SkillSha",
                "url": "https://skillsha.com"
              })
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://skillsha.com/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Digital Marketing with Gen AI Course",
                    "item": "https://skillsha.com/course/digital-marketing-course-with-gen-ai"
                  }
                ]
              })
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Course",
                "name": "Digital Marketing with Gen AI",
                "description": "A 24-week digital marketing training program combining core growth marketing fundamentals — SEO, paid advertising, content marketing, email/marketing automation, and analytics — with practical use of Generative AI tools such as ChatGPT, Claude, and Midjourney for campaign copy, ad creative, and workflow automation.",
                "provider": {
                  "@type": "EducationalOrganization",
                  "name": "SkillSha",
                  "sameAs": "https://skillsha.com"
                },
                "url": "https://skillsha.com/course/digital-marketing-course-with-gen-ai",
                "inLanguage": "en",
                "educationalCredentialAwarded": "Certificate of Completion in Digital Marketing with Gen AI",
                "coursePrerequisites": "No prior marketing experience required; beginner-friendly curriculum.",
                "hasCourseInstance": [
                  {
                    "@type": "CourseInstance",
                    "courseMode": "online",
                    "courseWorkload": "PT45H",
                    "duration": "P24W",
                    "instructor": [
                      {
                        "@type": "Person",
                        "name": "Mr. Ibaad",
                        "jobTitle": "Performance Marketing Specialist"
                      },
                      {
                        "@type": "Person",
                        "name": "Mr. Akshay Mishra",
                        "jobTitle": "Social Media & Brand Strategy Expert"
                      },
                      {
                        "@type": "Person",
                        "name": "Ms. Hema",
                        "jobTitle": "Email & Marketing Automation Expert"
                      }
                    ]
                  }
                ],
                "offers": {
                  "@type": "Offer",
                  "category": "Paid",
                  "price": "13000",
                  "priceCurrency": "INR",
                  "url": "https://skillsha.com/course/digital-marketing-course-with-gen-ai",
                  "availability": "https://schema.org/InStock",
                  "validFrom": "2024-01-01"
                }
              })
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "What's the difference between Skillsha's Digital Marketing Course and other programs?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Unlike standard theory-based programs, SkillSha's course integrates Generative AI into every marketing module. You gain live campaign experience with real budgets, build a professional GitHub portfolio, and receive direct introductions to 350+ global hiring partners."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Do I need prior technical or coding experience?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "No. The course is beginner-friendly, and we teach technical skills (like Google Tag Manager, simple tracking scripts, and analytics dashboards) step-by-step."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Can I request a refund if the course doesn't suit me?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes, we offer a 14-day hassle-free refund policy from the date of your first session if you're not satisfied."
                    }
                  }
                ]
              })
            }}
          />
        </>
      )}

      {/* 2. Original Noida Flagship Schemas */}
      {isNoidaFlagship && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "EducationalOrganization",
                "name": "SkillSha Noida",
                "url": "https://skillsha.com/course/digital-marketing-course-in-noida-with-gen-ai",
                "logo": "https://skillsha.com/files/logo-icon.png",
                "description": "SkillSha Noida provides high-end, AI-powered digital marketing courses designed to produce top-tier growth marketers in Sector 62 and NCR.",
                "sameAs": [
                  "https://skillsha.com/about",
                  "https://skillsha.com/placement-report"
                ]
              })
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://skillsha.com/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Digital Marketing Noida",
                    "item": "https://skillsha.com/course/digital-marketing-course-in-noida-with-gen-ai"
                  }
                ]
              })
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Course",
                "name": "Digital Marketing Noida with Gen AI",
                "description": "A 24-week digital marketing training in Noida combining traditional marketing fundamentals with practical use of Generative AI tools.",
                "provider": {
                  "@type": "EducationalOrganization",
                  "name": "SkillSha Noida",
                  "sameAs": "https://skillsha.com"
                },
                "url": "https://skillsha.com/course/digital-marketing-course-in-noida-with-gen-ai",
                "inLanguage": "en",
                "educationalCredentialAwarded": "Certificate of Completion in Digital Marketing Noida with Gen AI",
                "coursePrerequisites": "No prior experience required; beginner-friendly curriculum.",
                "hasCourseInstance": [
                  {
                    "@type": "CourseInstance",
                    "courseMode": "online",
                    "courseWorkload": "PT45H",
                    "duration": "P24W",
                    "instructor": [
                      {
                        "@type": "Person",
                        "name": "Mr. Ibaad",
                        "jobTitle": "Performance Marketing Specialist"
                      },
                      {
                        "@type": "Person",
                        "name": "Mr. Akshay Mishra",
                        "jobTitle": "Social Media & Brand Strategy Expert"
                      },
                      {
                        "@type": "Person",
                        "name": "Ms. Hema",
                        "jobTitle": "Email & Marketing Automation Expert"
                      }
                    ]
                  }
                ],
                "offers": {
                  "@type": "Offer",
                  "category": "Paid",
                  "price": "13000",
                  "priceCurrency": "INR",
                  "url": "https://skillsha.com/course/digital-marketing-course-in-noida-with-gen-ai",
                  "availability": "https://schema.org/InStock",
                  "validFrom": "2024-01-01"
                }
              })
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "What's the difference between Skillsha's Digital Marketing Course in Noida and other courses?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "SkillSha highlights practitioner-led trainers, a strong focus on AI integration, and structured placement support as its main differentiators."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Is the Digital Marketing Course in Noida updated regularly?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes, the course is updated quarterly to reflect new tools, platforms, and AI capabilities, and alumni receive lifetime access to these updates."
                    }
                  }
                ]
              })
            }}
          />
        </>
      )}

      {/* SEO Course in Noida with Gen AI schema (no FAQPage, per content doc) */}
      {isSeoNoida && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"EducationalOrganization","@id":"https://skillsha.com/#organization","name":"SkillSha","alternateName":"SkillSha – IT Training & Placement Institute","url":"https://skillsha.com","logo":{"@type":"ImageObject","@id":"https://skillsha.com/#logo","url":"https://skillsha.com/files/logo-icon.png","width":512,"height":512},"email":"info@skillsha.com","telephone":["+91-7303082191","+91-8090725049"],"address":{"@type":"PostalAddress","streetAddress":"D-34, Sector-2","addressLocality":"Noida","addressRegion":"Uttar Pradesh","postalCode":"201301","addressCountry":"IN"},"contactPoint":[{"@type":"ContactPoint","contactType":"customer service","telephone":["+91-7303082191","+91-8090725049"],"email":"info@skillsha.com","areaServed":"IN","availableLanguage":["en","hi"]}]},{"@type":"WebSite","@id":"https://skillsha.com/#website","url":"https://skillsha.com","name":"SkillSha","publisher":{"@id":"https://skillsha.com/#organization"},"inLanguage":"en-IN"},{"@type":"BreadcrumbList","@id":"https://skillsha.com/course/seo-course-with-gen-ai-in-noida#breadcrumb","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://skillsha.com/"},{"@type":"ListItem","position":2,"name":"Courses","item":"https://skillsha.com/courses"},{"@type":"ListItem","position":3,"name":"SEO Course in Noida with Gen AI","item":"https://skillsha.com/course/seo-course-with-gen-ai-in-noida"}]},{"@type":"WebPage","@id":"https://skillsha.com/course/seo-course-with-gen-ai-in-noida#webpage","url":"https://skillsha.com/course/seo-course-with-gen-ai-in-noida","name":"SEO Course in Noida with Gen AI & Paid Internship | SkillSha","description":"Learn SEO, AI search (AEO/GEO) and Gen AI workflows in a 3–4 month SkillSha course in Noida with projects, paid internship and placement assistance.","isPartOf":{"@id":"https://skillsha.com/#website"},"about":{"@type":"Thing","name":"Search engine optimization"},"mainEntity":{"@id":"https://skillsha.com/course/seo-course-with-gen-ai-in-noida#course"},"publisher":{"@id":"https://skillsha.com/#organization"},"breadcrumb":{"@id":"https://skillsha.com/course/seo-course-with-gen-ai-in-noida#breadcrumb"},"author":{"@type":"Person","name":"Zara Khan"},"inLanguage":"en-IN","datePublished":"2026-12-10","dateModified":"2026-12-10","lastReviewed":"2026-12-10"},{"@type":"Course","@id":"https://skillsha.com/course/seo-course-with-gen-ai-in-noida#course","name":"SEO Course in Noida with Gen AI","description":"A 3–4 month practical SEO course covering keyword research, on-page and technical SEO, link building, local SEO, AI-search optimization (AEO/GEO), Gen AI-assisted workflows, analytics and reporting, followed by a paid internship on real-world projects after course completion. Taught in Hindi and English.","url":"https://skillsha.com/course/seo-course-with-gen-ai-in-noida","provider":{"@id":"https://skillsha.com/#organization"},"inLanguage":["en","hi"],"educationalLevel":"Beginner to Intermediate","coursePrerequisites":"No prior SEO experience required. Basic computer and internet skills and a Google account are recommended.","teaches":["Keyword research and search intent analysis","On-page SEO and people-first content optimization","Technical SEO audits","Link building and off-page SEO","Local SEO and Google Business Profile","AI search optimization (AEO/GEO)","SEO analytics and reporting with Search Console and GA4"],"educationalCredentialAwarded":"SkillSha Certificate of Completion","hasCourseInstance":{"@type":"CourseInstance","courseMode":["Online","Onsite","Blended"],"instructor":{"@type":"Person","name":"Ibaad","jobTitle":"Performance Marketing Specialist"},"location":{"@type":"Place","name":"SkillSha Learning Center","address":{"@type":"PostalAddress","streetAddress":"D-34, Sector-2","addressLocality":"Noida","addressRegion":"Uttar Pradesh","postalCode":"201301","addressCountry":"IN"}}},"offers":{"@type":"Offer","price":"15500","priceCurrency":"INR","category":"Paid","priceValidUntil":"2026-12-31","url":"https://skillsha.com/course/seo-course-with-gen-ai-in-noida"}}]}) }}
        />
      )}

      {/* 3. Performance Marketing Course in Noida Schemas */}
      {isPerformanceMarketing && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": [
                  {
                    "@type": "EducationalOrganization",
                    "@id": "https://skillsha.com/#organization",
                    "name": "Skillsha",
                    "alternateName": "SkillSha",
                    "url": "https://skillsha.com",
                    "logo": {
                      "@type": "ImageObject",
                      "url": "https://skillsha.com/files/logo-icon.png",
                      "caption": "Skillsha Logo"
                    },
                    "address": {
                      "@type": "PostalAddress",
                      "streetAddress": "D-34, Sector 2",
                      "addressLocality": "Noida",
                      "addressRegion": "Uttar Pradesh",
                      "postalCode": "201301",
                      "addressCountry": "IN"
                    },
                    "contactPoint": {
                      "@type": "ContactPoint",
                      "telephone": ["+91 73030 82191", "+91 80907 25049"],
                      "contactType": "admissions",
                      "email": "info@skillsha.com",
                      "availableLanguage": ["English", "Hindi"]
                    },
                    "sameAs": [
                      "https://www.linkedin.com/company/skillsha",
                      "https://www.instagram.com/skillsha_official"
                    ]
                  },
                  {
                    "@type": "WebSite",
                    "@id": "https://skillsha.com/#website",
                    "url": "https://skillsha.com",
                    "name": "Skillsha",
                    "publisher": {
                      "@id": "https://skillsha.com/#organization"
                    }
                  },
                  {
                    "@type": "BreadcrumbList",
                    "@id": "https://skillsha.com/course/performance-marketing-course-in-noida#breadcrumb",
                    "itemListElement": [
                      {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": "https://skillsha.com/"
                      },
                      {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "Courses",
                        "item": "https://skillsha.com/courses"
                      },
                      {
                        "@type": "ListItem",
                        "position": 3,
                        "name": "Performance Marketing Course in Noida",
                        "item": "https://skillsha.com/course/performance-marketing-course-in-noida"
                      }
                    ]
                  },
                  {
                    "@type": "WebPage",
                    "@id": "https://skillsha.com/course/performance-marketing-course-in-noida#webpage",
                    "url": "https://skillsha.com/course/performance-marketing-course-in-noida",
                    "name": "Performance Marketing Course in Noida with Internship | Skillsha",
                    "description": "Master performance marketing in Noida. Real ad spend, Google Ads, Meta Ads, GTM tracking, conversion rate optimisation and an included internship.",
                    "isPartOf": {
                      "@id": "https://skillsha.com/#website"
                    },
                    "breadcrumb": {
                      "@id": "https://skillsha.com/course/performance-marketing-course-in-noida#breadcrumb"
                    },
                    "inLanguage": "en-IN"
                  },
                  {
                    "@type": "Course",
                    "@id": "https://skillsha.com/course/performance-marketing-course-in-noida#course",
                    "name": "Performance Marketing Course in Noida with Internship",
                    "description": "Learn to plan, run, track and improve paid campaigns that are judged by results, not impressions. Master paid search, paid social, GTM tracking, conversion analytics, and campaign scaling under Mr. Ibaad with an included internship.",
                    "provider": {
                      "@id": "https://skillsha.com/#organization"
                    },
                    "educationalCredentialAwarded": "Certificate of Completion in Performance Marketing with Internship",
                    "coursePrerequisites": "Basic computer literacy and familiarity with spreadsheets; no prior marketing experience required.",
                    "hasCourseInstance": [
                      {
                        "@type": "CourseInstance",
                        "courseMode": ["blended", "onsite", "online"],
                        "courseWorkload": "PT45H",
                        "duration": "P24W",
                        "location": {
                          "@type": "Place",
                          "name": "Skillsha Noida Centre",
                          "address": {
                            "@type": "PostalAddress",
                            "streetAddress": "D-34, Sector 2",
                            "addressLocality": "Noida",
                            "addressRegion": "Uttar Pradesh",
                            "postalCode": "201301",
                            "addressCountry": "IN"
                          }
                        },
                        "instructor": [
                          {
                            "@type": "Person",
                            "name": "Mr. Ibaad",
                            "jobTitle": "SEM & Conversion Rate Optimization Specialist"
                          }
                        ]
                      }
                    ],
                    "offers": {
                      "@type": "Offer",
                      "category": "Paid",
                      "price": "15500",
                      "priceCurrency": "INR",
                      "url": "https://skillsha.com/course/performance-marketing-course-in-noida",
                      "availability": "https://schema.org/InStock",
                      "validFrom": "2024-01-01"
                    }
                  },
                  {
                    "@type": "FAQPage",
                    "@id": "https://skillsha.com/course/performance-marketing-course-in-noida#faq",
                    "mainEntity": data.faqs.map((faq: any) => ({
                      "@type": "Question",
                      "name": faq.q,
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": faq.a
                      }
                    }))
                  }
                ]
              })
            }}
          />
        </>
      )}

      {/* 4. Dynamic Schemas for other flagships */}
      {isOtherFlagship && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "EducationalOrganization",
                "name": "SkillSha",
                "url": `https://skillsha.com/course/${slug}`,
                "logo": "https://skillsha.com/files/logo-icon.png",
                "description": "SkillSha is an AI-native academy offering project-based, mentor-led training programs.",
                "sameAs": [
                  "https://skillsha.com/about",
                  "https://skillsha.com/placement-report"
                ]
              })
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://skillsha.com/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": `${data.title} Course`,
                    "item": `https://skillsha.com/course/${slug}`
                  }
                ]
              })
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(dynamicCourseSchema)
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(dynamicFaqSchema)
            }}
          />
        </>
      )}

      <CourseDetailClient id={id} data={data} city={cityInfo?.name} />
    </>
  );
}
