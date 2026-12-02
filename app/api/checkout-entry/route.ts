import { getCheckoutReady } from "@/lib/config/live-offering";
import { EXTERNAL_SIGNUP_URL } from "@/lib/config/site";
import { COMPLETE_OFFER } from "@/lib/config/offer";
export async function GET() {
  if (!await getCheckoutReady()) return Response.json({error:"Continue to the application to sign in and view purchasing options."},{status:503,headers:{"Cache-Control":"no-store"}});
  // Application must authenticate and resolve package_id on the server. This never grants credits.
  return Response.redirect(`${EXTERNAL_SIGNUP_URL}?intent=interview&package=${COMPLETE_OFFER.id}`,303);
}
