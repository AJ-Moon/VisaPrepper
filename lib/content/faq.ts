import { RELEASE, SHOW_INTERNATIONAL, SHOW_PREVIEW, US_INTERVIEW_LANGUAGES } from "@/lib/config/marketing-release";
import type { FaqEntry } from "@/lib/seo/json-ld";
export const HOMEPAGE_FAQ: FaqEntry[] = [
 {question:"Will Visa Prepper help me get my visa?",answer:"We help you prepare for the interview and find what to improve. The visa authority makes the decision. We do not guarantee approval."},
 {question:"Can I start before paying for interviews?",answer:"Yes. Eligible users can start with one free document check, a personalised checklist and free preparation guides. You can also view a sample report on this website. Choose the $44 video interview package only when you want more practice; video interviews are not included in the free option."},
 {question:"What if my first practice interview goes badly?",answer:"Your first practice shows you what needs work. You receive a report with feedback on your answer clarity and consistency, plus personalised tips. Use your remaining interviews to work on those areas. The paid package includes six interviews total. Your first attempt does not have to be perfect. A practice score is not a visa decision."},
 {question:"Are AI video interviews free?",answer:"No. Free access includes one document check, a personalised document checklist and preparation guides. Complete AI video interviews are included in the $44 package."},
 {question:"What do I get for $44?",answer:"Six complete AI video interviews, ten document checks, personalised practice tips, and results showing answer clarity and consistency problems. You have 90 days from purchase to use the package."},
 {question:"Does the AI use my documents?",answer:"Yes. It can ask questions based on the information you provide. It can point out answers that may not match."},
 {question:"What happens after six interviews?",answer:"You can buy the same package again. There is no monthly subscription. Earlier purchases keep their original terms."},
 {question:"Which destinations and languages are supported?",answer:"Supported routes include the United States, United Kingdom, France, Italy, Germany and Schengen. U.S. interviews support English, Urdu and Hindi; international interviews are in English. International preparation questions are available in English and Urdu. Document checking is available for all supported visa routes. VisaPrepper supports U.S. visa applicants worldwide, with AI interview practice and document checking for supported U.S. visa routes. International applicants can choose “Another country”, then select their actual nationality in the app. UK and European routes retain their applicant-country eligibility rules; check the supported route for your country in the app. Bengali interviews are coming soon."},
 {question:"Will I pay in rupees or taka?",answer:"The base price is $44 USD. Check the final currency and total before paying. Your bank may apply its own fees. We do not show estimated conversions."},
 {question:"Where do I sign up?",answer:"Preparation and document-check buttons open the secure application entry. Sign in or create an account there, then choose document review or an interview package. Existing signed-in users follow the app's own landing flow."},
 {question:"Can I get a refund?",answer:"Refunds apply to verified service or billing failures. We do not offer refunds simply because you change your mind or do not like the product when it works as described. If a genuine failure cannot be resolved, a full or partial refund applies to the affected service. Read our Refund Policy at visaprepper.com/refund-policy, or contact hello@visaprepper.com. Your rights under applicable law are unaffected."},
 {question:"What about privacy?",answer:"Share only what you need for practice. Do not send visa documents through the partner form. Read our Privacy Policy for data use and deletion requests."},
];


export function getHomepageFaq(): FaqEntry[] {
  if (!SHOW_PREVIEW && !SHOW_INTERNATIONAL && !RELEASE.spanish) return HOMEPAGE_FAQ;
  return HOMEPAGE_FAQ.map(item => {
    if (SHOW_PREVIEW && item.question === "Are AI video interviews free?") return {
      ...item,
      answer: "Eligible U.S. applicants can try a free interview preview before buying. Complete interviews and their detailed reports are included in the paid package.",
    };
    if (SHOW_PREVIEW && item.question === "Can I start before paying for interviews?") return {
      ...item,
      answer: "Yes. Eligible U.S. applicants can try the interview preview or use one separate free U.S. Document Check. Choose a paid plan when you want complete interviews and detailed coaching.",
    };
    if (item.question === "Which destinations and languages are supported?") return {
      ...item,
      answer: `U.S. interview practice is available to eligible applicants worldwide in ${US_INTERVIEW_LANGUAGES}. ${SHOW_INTERNATIONAL ? "Full application reviews for supported UK and European routes are paid. Eligibility depends on your route and applicant circumstances." : "Supported international interviews are in English."}`,
    };
    return item;
  });
}
