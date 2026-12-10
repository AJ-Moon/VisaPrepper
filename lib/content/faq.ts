import { DESTINATION_OFFERS as offers, PACKAGE_VALIDITY_DAYS } from "@/lib/config/destination-offers";
import { DESTINATION_NAMES, type ReviewRoute } from "@/lib/config/handoff";
import { SHOW_INTERNATIONAL, SHOW_PACKAGES, SHOW_PREVIEW, US_INTERVIEW_LANGUAGES } from "@/lib/config/marketing-release";
import type { FaqEntry } from "@/lib/seo/json-ld";

export function getHomepageFaq({ essential, complete, single, three, routes }: {
  essential: boolean;
  complete: boolean;
  single: boolean;
  three: boolean;
  routes: ReviewRoute[];
}): FaqEntry[] {
  const destinations = [...new Set(routes.map(route => DESTINATION_NAMES[route.destination]))];
  const showReviews = SHOW_INTERNATIONAL && destinations.length > 0;
  const usPlans = [
    ...(SHOW_PACKAGES && essential ? [`Essential is $${offers.essential.price} and includes ${offers.essential.interviews} full AI interviews and ${offers.essential.checks} U.S. Document Checks.`] : []),
    ...(!SHOW_PACKAGES || complete ? [`Complete is $${offers.complete.price} and includes ${offers.complete.interviews} full AI interviews and ${offers.complete.checks} U.S. Document Checks.`] : []),
  ];
  const reviewPlans = [
    ...(single ? [`Single Review is $${offers.single.price}.`] : []),
    ...(three ? [`Three Reviews is $${offers.three.price}.`] : []),
  ];

  return [
    {
      question: "What can I try for free?",
      answer: SHOW_PREVIEW
        ? "Eligible U.S. applicants can try one free AI interview preview with feedback and use one separate free U.S. Document Check. Full interviews and detailed coaching reports come with paid plans."
        : "Eligible U.S. applicants can use one free Document Check, read the preparation guides and view sample reports. Full AI interviews and detailed coaching reports come with paid plans.",
    },
    {
      question: "How long does a full U.S. mock interview usually last?",
      answer: "The conversation typically lasts 10–15 minutes. You answer questions for your visa category, with follow-ups based on what you say. Afterwards, you receive a detailed personalised performance report." + (SHOW_PREVIEW ? " The free preview lets you try two questions and receive brief personalised feedback before purchasing." : ""),
    },
    {
      question: "What’s included in the U.S. preparation plans?",
      answer: [...usPlans, usPlans.length ? "Prices are in USD. Full interviews include personalised feedback and coaching." : "See the pricing page for available plans."].join(" "),
    },
    ...(showReviews ? [{
      question: "How do UK and European Application Reviews work?",
      answer: ["One paid review compares documents for one supported visa application. You’ll see missing, unclear or inconsistent details and what to check next. The checklist and sample report are free. International review packages have their own allowances. The free U.S. Document Check applies to eligible U.S. applications.",
        ...reviewPlans, ...(reviewPlans.length ? ["Prices are in USD."] : [])].join(" "),
    }] : []),
    {
      question: "Which destinations and interview languages are supported?",
      answer: `Eligible applicants worldwide can prepare for supported U.S. visa categories. U.S. interview practice is available in ${US_INTERVIEW_LANGUAGES}.${showReviews ? ` Application Reviews cover supported categories in ${new Intl.ListFormat("en").format(destinations)} for eligible Pakistani and Indian applicants who live in and apply from their own country.` : " UK and European routes have country-specific eligibility."}`,
    },
    {
      question: "Can I prepare more than one application?",
      answer: "Yes. You can keep separate applications in the same account. Select the application you want to work on before starting an interview, check or review.",
    },
    {
      question: "How long are paid credits valid?",
      answer: `Paid credits are valid for ${PACKAGE_VALIDITY_DAYS} days from purchase. Packages are one-time purchases without automatic renewal. Earlier purchases keep their original terms.`,
    },
    {
      question: "Does the AI use my application details?",
      answer: "Yes. The interviewer can ask questions based on the details you provide. Your feedback can point out where an answer needs clarification or differs from those details.",
    },
    {
      question: "Will Visa Prepper help me get my visa?",
      answer: "We help you prepare and find what to improve. The visa authority makes the decision. We do not guarantee approval.",
    },
    {
      question: "Can I get a refund?",
      answer: "Refunds apply to verified service or billing failures. We do not offer refunds simply because you change your mind or do not like the product when it works as described. If a genuine failure cannot be resolved, a full or partial refund applies to the affected service. Read our Refund Policy at visaprepper.com/refund-policy, or contact hello@visaprepper.com. Your rights under applicable law are unaffected.",
    },
    {
      question: "What about privacy?",
      answer: "Share only what you need for practice. Do not send visa documents through the partner form. Read our Privacy Policy for data use and deletion requests.",
    },
  ];
}
