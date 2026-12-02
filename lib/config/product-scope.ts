import { RELEASE, US_INTERVIEW_LANGUAGES } from "./marketing-release";

// Owner-approved scope; language availability is specific to the operation and route.
export const INTERVIEW_LANGUAGE_SCOPE = `U.S. interview practice supports ${US_INTERVIEW_LANGUAGES}.`;
export const PREPARATION_LANGUAGE_SCOPE = "U.S. preparation questions are available in English, Urdu and Hindi. International preparation questions are available in English and Urdu. The report's Urdu explanation option is separate from the interview language.";
export const US_APPLICANT_SCOPE = `VisaPrepper supports U.S. visa applicants worldwide, with AI interview practice and document checking for supported U.S. visa routes. ${RELEASE.handoffV2 || RELEASE.localReview ? "Confirm your destination and enter your actual applicant details in the app." : "International applicants can choose “Another country”, then select their actual nationality in the app."}`;
export const NON_US_APPLICANT_SCOPE = "UK and European routes retain their applicant-country eligibility rules; check the supported route for your country in the app.";
export const APPLICANT_SCOPE = `${US_APPLICANT_SCOPE} ${NON_US_APPLICANT_SCOPE}`;
