import assert from "node:assert/strict";
const origin=process.argv[2]||"http://localhost:3004";
const review=process.argv.includes("--review");
const commercial=process.argv.includes("--commercial");
const fullCatalog=review||commercial;
const reviewRoutes=["/uk-visa-application-review","/schengen-visa-application-review"];
const canonicalOrigin="https://visaprepper.com";
const sitemapResponse=await fetch(origin+"/sitemap.xml");
assert.equal(sitemapResponse.status,200);
const sitemap=await sitemapResponse.text();
const routes=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
assert.equal(routes.length,commercial ? 75 : 64);
if(commercial){
 const spanish=routes.filter(path=>path.startsWith("/es/"));
 assert.equal(spanish.length,9);
 assert.ok(spanish.includes("/es/simulador-entrevista-visa-americana"));
 assert.equal(spanish.filter(path=>path.startsWith("/es/blog/")).length,8);
}
for(const path of ["/us-visa-mock-interview","/ai-visa-interview"])assert.ok(routes.includes(path),"product page in sitemap "+path);
assert.equal(new Set(routes).size,routes.length);
for(const path of reviewRoutes) assert.equal(routes.includes(path),commercial,"international review in commercial sitemap only: "+path);
assert.ok(!routes.includes("/start"));
assert.ok(routes.includes("/blog/best-ai-visa-interview-tools"));
assert.ok(routes.includes("/blog/free-ai-visa-mock-interview-online"));
assert.ok(routes.includes("/document-checks"));
const practiceRoutes=["/visa-interview-practice","/visa-interview-practice/india","/visa-interview-practice/pakistan"];
for(const path of practiceRoutes)assert.ok(routes.includes(path),"practice route in sitemap "+path);
const pages=new Map(),titles=new Set(),descriptions=new Set(),links=new Set();
for(const path of review ? [...routes,...reviewRoutes] : routes){
 const response=await fetch(origin+path);assert.equal(response.status,200,path);
 const html=await response.text();pages.set(path,html);
 assert.ok(!/noindex/i.test(response.headers.get("x-robots-tag")||""),path);
 if(path.startsWith("/es/"))assert.match(html, /<html[^>]+lang="es"/);
 assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length,1,path+" one h1");
 const title=html.match(/<title>(.*?)<\/title>/s)?.[1];
 assert.ok(title&&!titles.has(title),path+" unique title");titles.add(title);
 const description=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
 assert.ok(description&&!descriptions.has(description),path+" unique description");descriptions.add(description);
 assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)?.[1]).href,new URL(path,canonicalOrigin).href,path+" canonical");
 assert.equal(/<meta name="robots" content="[^"]*noindex/.test(html),review,path+" correct indexing policy");
 assert.match(html,/<meta property="og:image" content="[^"]+"/,path+" social image");
 for(const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)){
  const schema=JSON.parse(m[1]);
  assert.ok(!JSON.stringify(schema).includes('"aggregateRating"'),path+" no invented ratings");
 }
 const text=html.replace(/<script\b[^>]*>.*?<\/script>/gs,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ");
 assert.ok(!/\$(15|35)\b|Unlimited document checks|3 realistic interviews|5 practice interviews/.test(text),path+" no superseded offers");
 // Campaign pages use the approved “Practise before it matters” voice. Keep legacy editorial pages unchanged.
 if (!/^\/(?:$|pricing$|visa-types\/|visa-interview-practice$)/.test(path)) {
   assert.ok(!/\bpractise\b|\bpractising\b|\bpractised\b/i.test(text),path+" retains its editorial spelling");
 }
 assert.ok(!/App access: Pakistan and India|app(?:lication)? (?:access )?currently supports (?:applicants from )?Pakistan and India|Bangladesh support (?:is|are) coming soon|more applicant countries are planned/i.test(text),path+" no obsolete country gate in public copy");
 assert.ok(!/purchas(?:ing|es) (?:is|are) (?:currently )?unavailable|(?:checkout|interview purchasing) is not available yet/i.test(text),path+" no obsolete purchasing notice");
 for(const img of html.matchAll(/<img\b[^>]*>/g))assert.ok(/\balt="[^"]*"/.test(img[0]),path+" image alt attribute");
 // Links into the signed-in app are nofollow, so crawlers do not index its per-plan sign-up URLs as duplicate empty pages.
 for(const tag of html.matchAll(/<a\b[^>]*href="https:\/\/app\.visaprepper\.com[^"]*"[^>]*>/g))assert.match(tag[0],/\brel="[^"]*\bnofollow\b/,path+" app link is nofollow: "+tag[0].slice(0,120));
 for(const tag of html.matchAll(/<a\b[^>]*data-intent="(paid|free)"[^>]*>/g)){
  const href=tag[0].match(/href="([^"]+)"/)?.[1];
  // Free-start buttons open account creation (release 1656169); package buttons keep the app entry.
  const expected=tag[1]==="free"?"https://app.visaprepper.com/signup":"https://app.visaprepper.com";
  assert.equal(href,expected,path+" "+tag[1]+" conversion continues to the verified app entry");
 }
 // Customer stories keep their substance; only the brand-wide spelling style is normalized.
}
for(const[path,html]of pages){
 for(const m of html.matchAll(/href="([^"]+)"/g)){
  if(!m[1].startsWith("/")&&!m[1].startsWith("#"))continue;
  const url=new URL(m[1].replaceAll("&amp;","&"),origin+path);
  if(url.pathname.startsWith("/_next/"))continue;
  // Cloudflare replaces mailto links with this path, then decodes them in the
  // browser. It is an email link, not an internal website page to crawl.
  if(url.pathname==="/cdn-cgi/l/email-protection")continue;
  links.add(url.pathname+url.search);
  if(url.hash&&pages.has(url.pathname))assert.ok(pages.get(url.pathname).includes('id="'+url.hash.slice(1)+'"'),path+" anchor "+m[1]);
 }
}
for(const path of links)assert.equal((await fetch(origin+path)).status,200,"link "+path);
const home=pages.get("/");
// Owner, 30 Nov 2026: product searches come first; the brand stays in the title and "Visa Prepper" in the description.
assert.match(home,/<title>US Visa Interview Practice &amp; AI Mock Interview \| VisaPrepper<\/title>/,"product-first homepage title with brand");
assert.match(home,/<h1[^>]*>\s*<span>Months of preparation\./i);
assert.match(home,/VisaPrepper \(Visa Prepper\)/,"brand spelling variant on the homepage");
assert.ok(!home.includes("Example scenario — not a customer review"));
const reviewIds=[...home.matchAll(/data-review-id="(review-\d+)"/g)].map(match=>match[1]);
assert.ok(reviewIds.length > 0);
for(const id of new Set(reviewIds)) assert.equal(reviewIds.filter(candidate=>candidate===id).length,2);
assert.doesNotMatch(home,/US L-1 work visa|UK Student visa|Italy student visa/);
assert.match(home,/data-review-set="original"/);
assert.match(home,/data-review-set="duplicate"/);
const product=[...home.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1])).find(s=>s["@type"]==="SoftwareApplication");
const website=[...home.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1])).find(s=>s["@type"]==="WebSite");
assert.equal(website.name,"VisaPrepper");
assert.deepEqual(website.alternateName,["Visa Prepper","visaprepper.com"]);
assert.deepEqual(product.publisher,website.publisher,"app and website share the brand publisher");
for(const path of practiceRoutes){
 const html=pages.get(path);
 const alternates=[...html.matchAll(/<link\b[^>]*rel="alternate"[^>]*>/gi)].map(m=>m[0]);
 for(const [language,href]of [["en","/visa-interview-practice"],["en-IN","/visa-interview-practice/india"],["en-PK","/visa-interview-practice/pakistan"],["x-default","/visa-interview-practice"]])assert.ok(alternates.some(tag=>new RegExp(`hreflang="${language}"`,"i").test(tag)&&tag.includes(`href="${canonicalOrigin}${href}"`)),path+" reciprocal regional alternate "+language);
}
assert.deepEqual(product.offers.map(p=>p.price),fullCatalog ? [0,19.99,44] : [0,44]);
assert.deepEqual(product.inLanguage,fullCatalog ? ["en","ur","hi","es"] : ["en","ur","hi"]);
for(const phrase of ["Explore sample document report", "U.S. Document Check", "UK Application Review", "Schengen Application Review", "Illustrative sample", "Self", "Family support", "WhatsApp help", "Chat with us on WhatsApp", "Secure payments powered by Stripe"])assert.ok(home.includes(phrase),phrase);
for(const offer of product.offers){assert.equal(offer.eligibleRegion.name,"Worldwide");assert.match(offer.description,/UK and European routes retain their applicant-country eligibility rules/);}
assert.equal(product.offers.find(p=>p.price===44).availability,commercial ? "https://schema.org/InStock" : undefined);
assert.ok(home.includes("U.S. visa preparation for applicants worldwide"));
assert.ok(home.includes(fullCatalog ? "live in and apply from their own country" : "UK and European routes have country-specific eligibility"));
for(const slug of ["f1-visa-mock-interview-online-7-day-plan","us-visa-interview-preparation-any-country","b1-b2-visa-mock-interview-scenarios"]){
 const path="/blog/"+slug;assert.ok(routes.includes(path),"new article in sitemap "+path);
 assert.ok(home.includes(path),"new article linked from home "+path);
 assert.ok(pages.get("/blog").includes(path),"new article linked from blog "+path);
 const html=pages.get(path);assert.ok(html.includes("2026-11-17"),"accurate new article date "+path);
 assert.ok(html.includes("https://travel.state.gov/"),"official article source "+path);
}

assert.ok(!home.includes("Application Check limits:"), "no technical upload limits on the homepage");
assert.match(home, /powered-by-stripe-white\.svg/);
assert.equal(home.includes("Try My Free Mock Interview"),fullCatalog,"preview primary CTA only staged");
assert.doesNotMatch(home.slice(0,home.indexOf('id="pricing"')), /about 2 minutes|2 questions/);
if(fullCatalog){
  assert.ok(home.indexOf('id="hero-title"') < home.indexOf('id="destination-paths"') && home.indexOf('id="destination-paths"') < home.indexOf('<video'));
  assert.match(home, commercial
    ? /href="https:\/\/app\.visaprepper\.com\/signup\?destination=US&amp;intent=preview"/
    : /href="\/start\?destination=US&amp;intent=preview"/);
  assert.match(home, /See How It Works/);
  assert.match(home, /Two questions\. Personalised feedback\. No payment required/);
  assert.match(home, /Reveal the follow-up/);
  const pricing=pages.get("/pricing").replaceAll("<!-- -->","");
  for(const phrase of ["Free Experience","$19.99","$8.99","$16.99","WELCOME25","2 questions","Secure payments powered by Stripe","UK &amp; Europe"])assert.ok(pricing.includes(phrase),phrase);
  assert.equal((await fetch(origin+"/start?destination=US&intent=preview")).status,200);
  assert.match(pricing,/2 complete AI interviews/);
  assert.match(pricing,/3 U.S. Document Checks/);
  assert.match(pricing,/destination=US&amp;intent=interview&amp;package=launch&amp;promo=WELCOME25/);
  assert.match(pages.get("/visa-types/f1"),/destination=US&amp;intent=preview&amp;category=F1/);
  assert.equal([...pricing.matchAll(/<option[^>]*value="[A-Z]{2}:[A-Z_]+"/g)].length,31);
  for(const destination of ["ES","NL","CH"]) assert.match(pricing,new RegExp(`value="${destination}:SCHENGEN_TOURISM"`));
  if(commercial){
    assert.match(pricing,/https:\/\/app\.visaprepper\.com\/signup\?destination=US&amp;intent=preview/);
    assert.doesNotMatch(pricing+" "+home,/coming soon|awaiting (?:activation|availability)|preview only|release approval/i);
    for(const path of routes.filter(path=>path.startsWith("/es/"))){
      assert.match(pages.get(path),/https:\/\/app\.visaprepper\.com\/signup\?destination=US&amp;intent=preview/);
    }
  }else{
    const reviewLink=await fetch(origin+"/start?destination=GB&category=GB_STUDENT&intent=review&package=review_3&promo=PARTNER1&utm_source=newsletter&from=/pricing");
    assert.equal(reviewLink.status,200);
    assert.match(await reviewLink.text(),/Preselected package.*?Three Reviews/);
    assert.doesNotMatch(pricing,/https:\/\/app\.visaprepper\.com[^" ]*intent=preview/);
  }
}else{
  for(const path of reviewRoutes)assert.equal((await fetch(origin+path)).status,404,path);
  assert.doesNotMatch(pages.get("/pricing"),/\$19\.99|\$8\.99|\$16\.99|WELCOME25/);
}

assert.match(home, /role="tablist"/);
const videoTag=home.match(/<video[^>]*>/i)?.[0]||"";
assert.ok(videoTag.includes('controls=""'));
assert.ok(!/autoPlay|autoplay/.test(videoTag),"video requires user playback");
assert.ok(home.indexOf('<video') < home.indexOf('id="sample-report"'),"video before document examples");
assert.ok(home.indexOf('id="interview-example"') < home.indexOf('id="sample-report"'),"interview feedback grouped with the film");
for(const text of ["Your application says one thing. Will your answers say the same?", "Don’t just practise. Know what to improve.", "Explore sample interview report", "My father is sponsoring me.", "A U.S. Document Check reviews a supported application PDF."])assert.ok(home.includes(text),text);
assert.ok(!home.includes("Confidence drops on follow-up questions"));
for(const text of ["Supporting evidence and limitations", "View source evidence", "Document_08.pdf", "Saved application details", "Excerpts from a real mock interview", "He afford me.", "Yeah, yeah, yeah.", "136 words/min", "41/100"])assert.ok(!home.includes(text),"no obsolete public sample content: "+text);
assert.match(pages.get("/contact"),/https:\/\/wa.me\/17325188581/);
assert.ok(pages.get("/contact").includes("Do not send passports"));
assert.ok(!home.includes('src="/reference-screenshots/'));
assert.ok(!pages.get("/partners").includes("ajmoon2202@gmail.com"),"partner email is not shown on the public page");
assert.ok(!pages.get("/partners/apply").includes("ajmoon2202@gmail.com"),"partner email is not shown in the form HTML");
for(const phrase of ["Full name","Email","WhatsApp or phone","Website or social profile URL","Send Application"])assert.ok(pages.get("/partners/apply").includes(phrase),`partner form ${phrase}`);
for(const lang of fullCatalog ? ["ur","hi","es"] : ["ur","hi"])assert.ok(home.includes('lang="'+lang+'"'),lang+" language tag");
assert.match(await(await fetch(origin+"/start")).text(),/noindex/);
assert.equal((await fetch(origin+"/does-not-exist")).status,404);
assert.equal((await fetch(origin+"/visa-interview-practice/unsupported-country")).status,404);
assert.match(await(await fetch(origin+"/robots.txt")).text(),/Sitemap: https:\/\/visaprepper.com\/sitemap.xml/);
assert.equal((await fetch(origin+"/opengraph-image")).headers.get("content-type"),"image/png");
assert.equal((await fetch(origin+"/api/partners")).status,405);
// Visitor-country lookup that gates the Meta Pixel to the ad markets: never cached, stores nothing.
const geo=await fetch(origin+"/api/geo");assert.equal(geo.status,200);assert.match(geo.headers.get("cache-control")||"",/no-store/);assert.ok("country" in await geo.json(),"geo returns a country field");
for(const [path,html]of pages)assert.ok(!html.includes("connect.facebook.net"),path+" has no pixel script in server HTML");
// This handoff verification is GET-only: no partner/contact submissions, even locally.
console.log(JSON.stringify({pages:routes.length,localReviewPages:review ? reviewRoutes.length : 0,internalLinks:links.size,checks:"PASS: GET-only route/metadata/link crawl, app-entry handoffs, illustrative samples, non-autoplay video, WhatsApp contact, unchanged testimonials, live-offer messaging, three linked articles. No forms submitted or checkout sessions created; live payment processing was not tested."},null,2));
