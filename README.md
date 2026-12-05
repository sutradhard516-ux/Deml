# TechCare Computers – Computer Repair Shop Website

Static website (HTML + CSS + JS). Backend ki zarurat nahi hai. Ise kisi bhi free hosting par daal sakte hain.

## Files
```
index.html      → poori website + SEO tags + Google structured data
css/style.css   → design
js/main.js      → mobile menu, counters, inquiry form (WhatsApp par jaata hai)
images/         → favicon (yahan shop ki photos aur og-image.jpg daalein)
robots.txt      → Google crawler ke liye
sitemap.xml     → Google Search Console mein submit karein
```

## Step 1: Apni details replace karein
`index.html`, `js/main.js`, `robots.txt`, `sitemap.xml` mein ye sample values find-replace karein:

| Sample value | Kya daalna hai |
|---|---|
| `TechCare Computers` / `TechCare` | Shop ka asli naam |
| `+91 98765 43210`, `+919876543210`, `919876543210`, `+91-9876543210` | Shop ka phone / WhatsApp number |
| `Jaipur`, `Rajasthan`, `302001`, `IN-RJ` | Aapka city, state, pincode |
| `Shop No. 12, Main Market, MI Road` | Poora address |
| `26.9124` / `75.7873` | Shop ki latitude/longitude (Google Maps par shop par right-click karke copy karein) |
| `https://www.techcarecomputers.in` | Aapka domain |
| `info@techcarecomputers.in` | Email |
| `YOUR_GOOGLE_REVIEW_LINK` | Google Business Profile ka review link |
| Facebook/Instagram links (`sameAs`) | Asli social media links |
| Reviews, stats (10+ years, 2000+) | Sirf sachchi information daalein |
| Footer ke "Service Areas" | Aapke aas-paas ke mohalle |

`images/og-image.jpg` naam se shop ki ek photo (1200×630) bhi daalein. WhatsApp par link share karne par yahi photo dikhti hai.

> Name, Address, Phone (NAP) website aur Google Business Profile dono par **bilkul same** hone chahiye. Local ranking ke liye ye sabse important hai.

## Step 2: Website live karein (free)
- **Netlify**: netlify.com → "Add new site" → folder drag-and-drop karein.
- Ya **GitHub Pages** / **Cloudflare Pages**.
- Apna domain (jaise `.in`, ~₹500-800/saal) kharid kar connect karein.

## Step 3: Google Maps par shop dikhane ke liye (sabse zaroori)
Google Maps aur "computer repair near me" search mein shop **Google Business Profile** se dikhti hai, sirf website se nahi.

1. https://business.google.com par jaakar shop register karein.
2. Category: **Computer repair service** (secondary: Laptop repair, Data recovery service, Computer store).
3. Wahi naam, address, phone daalein jo website par hai.
4. Website field mein apni website ka link daalein.
5. Verification (postcard/video/phone) complete karein.
6. 10+ achhi photos (shop ka bahar, andar, kaam karte hue) upload karein.
7. Services, opening hours aur description bharein.
8. Har customer se Google review maangein. Website ka "Google par Review Dein" button isi ke liye hai.
9. Hafte mein 1 baar Google Business par post daalein (offer, naya kaam, photo).

## Step 4: Google Search mein website index karwayein
1. https://search.google.com/search-console par apni site add karein.
2. `sitemap.xml` submit karein.
3. "URL Inspection" → homepage → "Request Indexing".
4. Structured data check karein: https://search.google.com/test/rich-results

## Website mein kya-kya hai
- **SEO**: city + service keywords wala title/description, canonical, Open Graph, geo tags
- **Structured data (JSON-LD)**: `LocalBusiness` / `ComputerStore` (address, hours, map, services) aur `FAQPage`
- **Customer ke liye**: Call Now buttons, WhatsApp button, mobile par neeche fixed Call/WhatsApp bar
- **Inquiry form**: customer ki details WhatsApp message banke shop ke number par jaati hain
- **Google Map embed** + "Get Directions" button
- Services, Why Us, Process, Reviews, FAQ sections
- Mobile responsive, fast loading (koi heavy library nahi)

## Ranking ke liye aage kya karein
- Har badi service ka alag page banayein (jaise `laptop-screen-replacement-jaipur.html`). Isse zyada keywords par rank milti hai.
- Justdial, Sulekha, IndiaMART, Facebook page par same NAP ke saath listing banayein.
- Asli shop/kaam ki photos use karein. Images ko compress karke `.webp` mein rakhein.
