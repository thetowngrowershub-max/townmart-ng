/**
 * TownMart's legal pages, seeded into `legal_documents`. They are templates:
 * plain-English starting points to be reviewed by a Nigerian lawyer and the
 * DPO before launch, then edited and republished from the compliance centre.
 * {{company.*}} and {{retention.*}} placeholders are filled in from settings
 * when a page is shown.
 *
 * Each template carries the version its text belongs to. The seed adds that
 * version if it is missing, so changing a template means giving it a new
 * version (below): existing sites then get the new text as a new dated
 * version, with the old one kept in the page's history.
 */

export const INITIAL_LEGAL_VERSION = "2026-10-draft";

/**
 * December 2026 update: the FCCPA 2018 and the FCCPC's draft Consumer
 * Protection Regulations 2026 (complaint handling, refund timings, distance
 * selling, unfair terms), the NDPA 2023 and its GAID, and the two delivery
 * options in the merchant agreement.
 */
export const FCCPC_UPDATE = "2026-12-05";

export const LEGAL_VERSIONS: Record<string, { effectiveAt: Date; changeNote: string | null }> = {
  [INITIAL_LEGAL_VERSION]: { effectiveAt: new Date("2026-10-01T00:00:00+01:00"), changeNote: null },
  [FCCPC_UPDATE]: {
    effectiveAt: new Date("2026-12-05T00:00:00+01:00"),
    changeNote: "Updated for Nigerian consumer protection (FCCPC) and data protection (NDPA) rules: complaint timelines, refund timings, delivery options and who pays when something goes wrong.",
  },
};

type Section = { heading: string; body: (string | string[])[] };
export type LegalTemplate = { slug: string; title: string; summary: string; version?: string; sections: Section[] };

export const templateVersion = (t: LegalTemplate) => t.version ?? INITIAL_LEGAL_VERSION;

export const LEGAL_TEMPLATES: LegalTemplate[] = [
  {
    slug: "privacy",
    version: FCCPC_UPDATE,
    title: "Privacy Policy",
    summary: "What personal data TownMart collects, why, who sees it, how long we keep it, and your rights under the Nigeria Data Protection Act 2023.",
    sections: [
      {
        heading: "1. Who we are",
        body: [
          "TownMart is run by {{company.legal_name}} (RC {{company.rc_number}}), {{company.address}}. We decide how and why your personal data is used, so we are the data controller under the Nigeria Data Protection Act 2023 (NDPA).",
          "Our Data Protection Officer (DPO) is {{company.dpo_name}}. Write to them at {{company.dpo_email}} about anything in this policy.",
          "This policy tells you what we do with your data. It does not ask for your consent. Where we need your consent, for example for marketing or optional cookies, we ask for it separately, and you can say no.",
        ],
      },
      {
        heading: "2. What we collect",
        body: [
          [
            "Customers: name, email, phone number, delivery addresses and the map pin you choose, orders and bookings, messages in the order chat, delivery codes, reviews, complaints and refund requests, and the photos you send with them.",
            "Merchants and service providers: business and owner details, business phone, address and map pin, verification documents, the reference from identity checks (never your raw BVN or NIN), bank account name and last four digits, and your sales and payout records.",
            "Riders: name, phone number, ID document, photo, vehicle details, bank account for payouts, the jobs you take, and your location while a delivery job is active.",
            "TownMart staff: account details and a record of what they do in the admin console.",
            "Everyone who visits: a hashed (pseudonymised) IP address, browser type, the pages you use and your cookie choices.",
          ],
          "We never see or store full card details. Our payment partner handles them.",
          "Most of this comes from you. Some comes from others: a merchant or rider records delivery events, a customer may name you in a complaint, and our payment partner tells us whether a payment succeeded.",
          "To place an order we need your name, phone number and, for delivery, your address. Without them we can't fulfil the order. Everything else is optional.",
        ],
      },
      {
        heading: "3. Why we use it, and our lawful basis",
        body: [
          [
            "To create your account, take orders and bookings, work out the delivery fee, deliver them and handle complaints and refunds: to perform our contract with you.",
            "To pay merchants and riders, keep accounting and tax records, and keep complaint records as consumer law requires: legal obligation.",
            "To keep TownMart secure, prevent fraud, check that riders and merchants are who they say they are, and improve the service: our legitimate interests, which we balance against your rights.",
            "To send marketing emails or SMS and to use analytics or marketing cookies: your consent, which you can withdraw at any time.",
          ],
        ],
      },
      {
        heading: "4. Your location",
        body: [
          "When you choose a delivery pin or let the site use your location, we use it to find the nearest shop that has your items, check that you are inside our service area (Mowe and the rest of Obafemi-Owode LGA, Ogun State) and work out the road distance for the delivery fee.",
          "Riders share their location about once a minute, and only while a delivery job is active. Customers and merchants on that order can see the rider's progress. We stop collecting it when the job ends.",
          "You can turn location off in your browser at any time and type your address instead.",
        ],
      },
      {
        heading: "5. Who sees your data",
        body: [
          [
            "The merchant you buy from sees your first name, delivery area, the items you ordered and the order chat, for as long as they need them to fulfil and support the order. Service providers who come to you also see your address.",
            "The rider on your order, whether a TownMart rider or the merchant's own rider, sees your name, delivery address and pin, and can contact you about that delivery.",
            "Flutterwave, our payment partner, to take payments, make refunds and pay merchants and riders.",
            "Google, to work out road distances from map coordinates, and for the optional \"Continue with Google\" sign-in.",
            "Our SMS and email providers, to send receipts, delivery codes, order updates and sign-in codes.",
            "Our hosting and security providers, who store and protect the service.",
            "The Federal Competition and Consumer Protection Commission (FCCPC), the Nigeria Data Protection Commission (NDPC), the police or a court, where the law requires it or a complaint is referred to them.",
          ],
          "Merchants and riders may use your details only for your order. They can't download customer lists, and they may not market to you unless you agree to hear from them separately.",
          "We never sell your personal data. Our DPO keeps the full list of companies that process data for us and can send it to you.",
        ],
      },
      {
        heading: "6. Where your data is stored",
        body: [
          "Our database is hosted in {{company.hosting_location}}. Some providers, such as Google and our hosting and security providers, may process data outside Nigeria. We transfer data abroad only on a basis the NDPA allows, such as an adequacy decision, contract clauses approved by the NDPC, or your consent, and we record each transfer.",
        ],
      },
      {
        heading: "7. How long we keep it",
        body: [
          [
            "Order, payment, refund and complaint records: six years, as tax, accounting and consumer law require, even after you delete your account.",
            "Rider locations: kept with the delivery record, so we can settle any complaint about that delivery.",
            "Abandoned shopping carts: {{retention.abandoned_carts}} days.",
            "Accounts never confirmed: {{retention.unverified_accounts}} days.",
            "Technical logs and in-app notifications: {{retention.logs}} days.",
            "Deleted accounts: anonymised {{retention.deletion_grace}} days after you ask, once the grace period ends.",
          ],
        ],
      },
      {
        heading: "8. Your rights",
        body: [
          [
            "See the personal data we hold about you and get a copy.",
            "Get your data in a machine-readable format, or have it sent to another company.",
            "Correct data that is wrong or incomplete.",
            "Have your data deleted when we no longer need it.",
            "Restrict or object to how we use it, including at any time to direct marketing.",
            "Withdraw your consent, without affecting what we did before.",
            "Ask a person to review a decision made only by automated means.",
          ],
          "Signed-in users can do most of this from the Privacy Centre in their account. Anyone can use the data request form at /legal/data-request, or write to our DPO. It is free.",
          "We answer within {{retention.dsr_response}} days. If you are not happy with our answer, you can complain to the Nigeria Data Protection Commission (NDPC) at ndpc.gov.ng.",
        ],
      },
      {
        heading: "9. Automated decisions",
        body: [
          "We use automatic checks to spot fraud, to choose the nearest shop with your items and to offer delivery jobs to nearby riders. None of these alone decides anything with legal or similarly serious effects on you. A person reviews any account suspension or complaint decision, and you can ask for that review.",
        ],
      },
      {
        heading: "10. Cookies",
        body: ["Necessary cookies keep you signed in and your cart working. Functional, analytics and marketing cookies are set only if you allow them. See our Cookie Policy. Change your choice at any time from \"Cookie settings\" in the footer."],
      },
      {
        heading: "11. Children",
        body: ["TownMart is for people aged 18 and over. Under-18s may use it only with the consent of a parent or guardian. We don't aim adverts at children. If we learn we hold a child's data without that consent, we delete it."],
      },
      {
        heading: "12. Security",
        body: ["Phone numbers, addresses and identity-check references are encrypted in our database. Connections are encrypted. Access is limited to staff who need it, and every access is logged. Staff accounts must use two-step sign-in. We keep a breach register. If a breach is likely to put your rights at risk, we tell the NDPC within 72 hours of becoming aware of it, and we tell you without delay if the risk to you is high."],
      },
      {
        heading: "13. Changes to this policy",
        body: ["Each version is dated and kept, and you can read earlier versions below. We tell you about important changes by email or a notice on the site before they take effect."],
      },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    summary: "The cookies TownMart uses and how to choose which ones you allow.",
    sections: [
      { heading: "1. What cookies are", body: ["Cookies are small files a website stores in your browser. We also use similar browser storage; this policy covers both."] },
      {
        heading: "2. The kinds we use",
        body: [
          [
            "Necessary (always on): keep you signed in, protect forms from abuse, remember your cart and your cookie choice. The site can't work without them.",
            "Functional: remember preferences such as recently viewed items.",
            "Analytics: tell us, in aggregate, how the site is used so we can improve it.",
            "Marketing: measure and personalise our adverts on other sites.",
          ],
        ],
      },
      { heading: "3. Your choice", body: ["When you first visit we ask which optional cookies you allow, with equally easy buttons to accept all, reject all optional cookies, or choose. No analytics or marketing scripts run until you say yes. Change your choice at any time from \"Cookie settings\" in the footer; we keep a record of each choice."] },
      { heading: "4. How long they last", body: ["Your cookie choice is remembered for 12 months, then we ask again. Sign-in cookies last until you sign out or for up to 30 days."] },
    ],
  },
  {
    slug: "terms",
    version: FCCPC_UPDATE,
    title: "Terms of Use",
    summary: "The rules for using TownMart and buying from merchants on it, in plain language.",
    sections: [
      {
        heading: "1. About TownMart",
        body: [
          "TownMart is an online marketplace run by {{company.legal_name}} (RC {{company.rc_number}}), {{company.address}}. Phone {{company.support_phone}}, email {{company.support_email}}.",
          "Independent merchants sell goods and services on TownMart: shops, supermarkets, restaurants, farms and service providers. When you buy, your contract for the item is with the merchant. TownMart runs the platform, takes your payment and holds it until delivery, and resolves problems between you and the merchant.",
          "Each store page shows the merchant's business name and area, and you can message the merchant from your order at any time. If you need the merchant's full business address or contact details, ask us and we will give them to you.",
        ],
      },
      {
        heading: "2. Where we operate",
        body: ["TownMart serves Mowe and the rest of Obafemi-Owode Local Government Area, Ogun State. We deliver only to addresses inside that area, and only from merchants close enough to serve you. We will widen the area as we grow."],
      },
      {
        heading: "3. Your account",
        body: ["You can buy as a guest or with an account. You must be 18 or over, or have a parent's or guardian's permission, to place an order. Keep your sign-in details private. Tell us straight away if you think someone else has used your account. You can turn on two-step sign-in for extra safety."],
      },
      {
        heading: "4. Prices and fees",
        body: [
          "All prices are in naira (₦). Before you pay, checkout shows the item prices, any discounts, the delivery fee for each merchant, TownMart's service fee and the VAT on that fee. The total you see is the total you pay. There are no hidden charges.",
          [
            "Delivery: a rate per kilometre of road distance from the merchant's shop to your delivery pin (currently ₦250 per km).",
            "Service fee: a percentage of your order after discounts, with a cap (currently 1%, up to ₦1,000), plus 7.5% VAT on that fee.",
            "Card and transfer charges: paid by TownMart, not by you.",
          ],
          "If a price or fee goes up while you are checking out, we show you the new total and you must confirm it before we take payment. If the same item shows two different prices at the same time, you pay the lower one.",
          "Nothing is added to your order unless you choose it. We don't use pre-ticked boxes.",
        ],
      },
      {
        heading: "5. Payment",
        body: [
          "You pay online at checkout through Flutterwave, our payment partner. TownMart never sees or stores your full card details.",
          "Some merchants who deliver with their own riders may also offer cash on delivery. You will see it at checkout only where it is available. Pay only the amount shown on your order, and never pay a rider more than that.",
          "Items are held for you for a short time while you pay (shown at checkout, currently 15 minutes). If payment doesn't arrive in that time, the order is cancelled and the items go back on sale. If you are charged for an order that was cancelled, we refund you in full.",
          "TownMart holds your payment until your order is delivered. The merchant is paid only after delivery and after the time to report a problem has passed.",
        ],
      },
      {
        heading: "6. Delivery",
        body: [
          "Each merchant delivers in one of two ways, and checkout shows which:",
          [
            "TownMart delivery: a rider whom TownMart has checked and approved collects the order from the merchant and brings it to you.",
            "Merchant delivery: the merchant's own rider, registered with TownMart, brings it to you.",
          ],
          "Either way, the goods stay at the merchant's or TownMart's risk until they are in your hands. If anything is lost, damaged or stolen on the way, you get your money back. You never have to sort it out with the rider yourself.",
          "We text you a 4-digit delivery code. Give it to the rider only when you have your order. Giving the code confirms delivery.",
          "Delivery times are estimates. If no time was agreed, the merchant must deliver within 30 days, and you can cancel for a full refund if they don't. See our Shipping & Delivery Policy.",
        ],
      },
      {
        heading: "7. Cancelling, returns and refunds",
        body: ["Our Refund & Returns Policy explains when you can cancel, return an item or get your money back, and how quickly we pay. Our Complaints & Disputes page explains how we handle problems and how long each step takes. Neither reduces your rights under the Federal Competition and Consumer Protection Act 2018 (FCCPA)."],
      },
      {
        heading: "8. Reviews",
        body: ["Only customers who bought can review. We don't edit reviews, hide honest negative reviews or pay for good ones. We remove reviews that are fake, paid for, abusive or break the law, and we tell the writer why."],
      },
      {
        heading: "9. Using TownMart fairly",
        body: ["Follow our Acceptable Use Policy: no fraud, fake orders or reviews, scraping, or attempts to get around our security. If you break it, we may cancel orders or close your account, and we tell you why unless the law prevents it. You can ask us to review that decision."],
      },
      {
        heading: "10. Your data",
        body: ["We handle your personal data as our Privacy Policy explains, under the Nigeria Data Protection Act 2023. Merchants and riders receive only what they need to fulfil your order."],
      },
      {
        heading: "11. Our responsibility to you",
        body: [
          "The merchant is responsible for the goods or service: their quality, safety and match with the listing. TownMart is responsible for running the platform with reasonable care, for the money we hold for you, for deliveries made by TownMart riders, and for making sure you get any refund you are owed.",
          "When you are owed a refund, TownMart pays it first and then recovers the money from the merchant where the merchant is at fault. You never have to chase the merchant or rider for it.",
          "Nothing in these terms limits or excludes any right you have under the FCCPA or other Nigerian law, or any liability that the law does not allow us to limit.",
        ],
      },
      {
        heading: "12. Disputes",
        body: ["If something goes wrong, use our complaints process first. It is free and fast. You can also complain to the Federal Competition and Consumer Protection Commission (FCCPC), use mediation, or go to a court with jurisdiction at any time. These terms are governed by the laws of the Federal Republic of Nigeria."],
      },
      {
        heading: "13. Changes to these terms",
        body: ["We may update these terms. We tell you about important changes by email or a notice on the site at least 14 days before they take effect. The version you accepted when you ordered is recorded with the order and applies to that order. Earlier versions are listed below."],
      },
    ],
  },
  {
    slug: "seller-agreement",
    version: FCCPC_UPDATE,
    title: "Seller Agreement",
    summary: "The terms for selling goods or services on TownMart, including the two delivery options and who is responsible for what.",
    sections: [
      { heading: "1. Who this is between", body: ["This agreement is between you (the merchant) and {{company.legal_name}}, which runs the TownMart marketplace. By accepting it during onboarding you confirm you can bind your business. Merchants who sign the TownMart Merchant Agreement are bound by that signed agreement, and it wins where the two differ. This page summarises it."] },
      { heading: "2. Where you can sell", body: ["TownMart operates in Mowe and the rest of Obafemi-Owode LGA, Ogun State. Your shop must be in that area, and you serve customers within the delivery distance TownMart sets."] },
      { heading: "3. Your listings and prices", body: ["You must own or be allowed to sell what you list. Describe it accurately, with real photos, and show its condition (new, used or refurbished) and any known defects. Keep prices and stock up to date, and follow our Prohibited Items policy.", "Show the full price in naira. Discounts must be real reductions; see our Promotions & Coupon Terms.", "You are responsible for the quality, safety, legality and labelling of your goods and services, including any licences or NAFDAC registration your trade needs. If you learn that a product is unsafe, stop selling it at once and tell TownMart."] },
      { heading: "4. Orders", body: ["Accept or decline every order within the time set for your business type. Hold to the price at checkout. Swap an item only if the customer agrees in the order chat. Pack and seal each order and label it with the order number."] },
      {
        heading: "5. Two ways to deliver",
        body: [
          "You choose one when you join, and can switch with 7 days' notice:",
          [
            "Option 1, TownMart delivers: a TownMart-approved rider collects the order. The customer pays online at checkout. The delivery fee pays TownMart delivery and the rider. TownMart is responsible for the order from pickup to delivery.",
            "Option 2, you deliver: your own riders, each registered on your dashboard with name, phone and ID, deliver using the TownMart delivery code. You keep the delivery fee. You may offer cash on delivery while you keep a cash float with TownMart. You are responsible for the order until the customer has it.",
          ],
        ],
      },
      {
        heading: "6. Responsibility and indemnity for your deliveries (option 2)",
        body: [
          "Under option 2 you bear the full risk of delivery. You indemnify TownMart, its officers and staff against any loss, damage, theft, injury, claim, refund, chargeback, fine or reasonable cost (including legal costs) arising from the delivery of your orders. This includes goods lost, damaged, spoiled or stolen in transit, cash not accounted for, late or failed delivery, and any act of your riders, including accidents, damage to property, fraud and misconduct.",
          "TownMart may recover these amounts from your balance or cash float. You pay any shortfall within 7 days of a written request.",
          "This indemnity is between you and TownMart. It does not reduce what customers are owed: TownMart refunds the customer first and then recovers the amount from you.",
        ],
      },
      { heading: "7. Fees, payments and payouts", body: ["Customers pay TownMart through our payment partner. We hold the payment until delivery is confirmed. Your money is released 3 days after delivery if no complaint is open, and paid to your verified bank account, less our commission and any refunds.", "Your commission rate and any fees are shown in your dashboard and in the Merchant Agreement before they apply. We give at least 30 days' written notice of any increase, and you can leave without charge before it starts."] },
      { heading: "8. Complaints and refunds", body: ["Customers report problems in the order chat within the window for your business type. You have 48 hours to reply and offer a replacement, partial refund or full refund. If you and the customer don't agree, TownMart acts as the go-between and decides within 2 working days. Either of you can ask for a review within 7 days.", "Where you are responsible, the refund comes from your balance or float. You must honour customers' rights under the Federal Competition and Consumer Protection Act 2018, including for faulty goods, whatever your own return window says."] },
      { heading: "9. Customer data", body: ["You see only what you need to fulfil and support each order. You may not copy customer details out of TownMart, or contact customers for marketing unless they have separately agreed to hear from you. The Data Processing Agreement applies."] },
      { heading: "10. Verification, standards and suspension", body: ["We verify your identity, your bank account and your shop location before you go live, and the riders you register. We make your business name and area visible to customers, and give your full contact details to a customer or regulator who needs them for a complaint.", "If something keeps going wrong, we use these steps in order: a reminder, a written warning, a pause of up to 7 days, then suspension. We suspend at once only for fraud, keeping money that belongs to TownMart or a customer, unsafe or illegal goods, abuse, misuse of customer data, or taking customers off TownMart. We tell you why in writing, and you can ask for a review."] },
      { heading: "11. Leaving and changes", body: ["You can pause your store at any time, or leave with 14 days' written notice. Material changes to this agreement are announced in your dashboard and by email at least 30 days ahead, and you will be asked to accept the new version."] },
    ],
  },
  {
    slug: "service-provider-terms",
    version: FCCPC_UPDATE,
    title: "Service Provider & Artisan Terms",
    summary: "Extra terms for businesses that offer bookable services on TownMart, on top of the Seller Agreement.",
    sections: [
      { heading: "1. Your services", body: ["Describe each service honestly: what is included, how long it takes, where it happens and the full price, including any balance paid on the day. Hold any licence or qualification your trade needs."] },
      { heading: "2. Availability and bookings", body: ["Keep your weekly hours and time off up to date. TownMart only offers times you are available, and a confirmed booking is a promise to turn up on time."] },
      { heading: "3. Cancellations", body: [["If the customer cancels 24 hours or more before the start, they get a full refund.", "If they cancel later, they get the partial refund shown on the booking. What you keep must not be more than your real loss from the late cancellation.", "If the customer cancels because of a death in the family or a hospital stay, they get a full refund.", "If you cancel or don't turn up, the customer gets a full refund, and repeated no-shows can lead to suspension."]] },
      { heading: "4. Quality and damage", body: ["Do the work with reasonable care and skill. If the work is not done as described, or you damage the customer's property, the customer can complain through TownMart and you must put it right, redo the work or refund them."] },
      { heading: "5. Safety and conduct", body: ["Treat customers and their homes with respect, carry ID when you visit, and never ask for payment outside TownMart for a booked service, apart from a balance shown on the booking."] },
      { heading: "6. Customer data", body: ["Customer addresses and phone numbers are shared only so you can perform the booking. The Data Processing Agreement applies to them."] },
    ],
  },
  {
    slug: "refunds",
    version: FCCPC_UPDATE,
    title: "Refund & Returns Policy",
    summary: "When you can cancel, return an item or get your money back, how quickly we pay, and who to contact.",
    sections: [
      {
        heading: "1. Your rights come first",
        body: [
          "This policy adds to your rights under the Federal Competition and Consumer Protection Act 2018 (FCCPA). It never takes any of them away. TownMart does not have a \"no refund\" policy.",
          "When you are owed a refund, TownMart pays it. We then recover it from the merchant where the merchant is at fault. You never have to chase a merchant or rider for your money.",
        ],
      },
      {
        heading: "2. Cancelling before it leaves the shop",
        body: [
          "You can cancel an order until the merchant marks it as ready or the rider collects it. You get a full refund, including delivery and the service fee.",
          "If the merchant cancels, doesn't accept your order in time, or can't supply an item, you get a full refund for what you don't receive. Restaurants: if your food isn't ready 20 minutes after the preparation time shown, you can cancel before pickup for a full refund.",
          "If an item is out of stock, the merchant may offer a swap in the order chat. A swap happens only if you say yes. If the swap costs less, you get the difference back. You never pay more unless you agree first.",
        ],
      },
      {
        heading: "3. Something wrong with your order",
        body: [
          "Tell us from your order page (\"Cancel, return or get help\"), with a photo where you can. Report as soon as you can, within these times after delivery, so we can check what happened while the evidence is fresh:",
          [
            "Cooked food (restaurants and food vendors): within 2 hours.",
            "Fresh produce from farms: within 12 hours.",
            "Groceries and supermarket items: within 24 hours.",
            "Other goods: within 7 days, or the longer time the merchant shows on the product page.",
          ],
          "This covers items that are wrong, missing, short in weight or count, expired, spoiled, unsafe, damaged, leaking or not as described. You get a refund for the affected items, or a replacement if you prefer and the merchant can supply it. If the whole order is affected, the delivery fee is refunded too.",
          "If you report later than these times, we still look at it if you had a good reason, or if the fault couldn't be seen on delivery.",
        ],
      },
      {
        heading: "4. Faults that show up later",
        body: [
          "For goods that aren't food or produce, such as electronics, household items and clothing: if a fault appears within 30 days of delivery, you just need to tell us what is wrong. We treat it as a fault that was there when you bought it, unless the merchant can show otherwise.",
          "If a fault appears after 30 days but within 3 months, tell us what happened. If it wasn't caused by misuse, the merchant must repair it, replace it or refund you. Any longer warranty the merchant or maker gives also applies.",
          "You don't need the original packaging to return a faulty item. The merchant pays the reasonable cost of returning it. A repair or replacement must be done within 14 days. If it isn't, or the fault comes back, you get a full refund, including delivery.",
        ],
      },
      {
        heading: "5. Lost, damaged or late deliveries",
        body: [
          "If your order doesn't arrive, or arrives damaged or tampered with, you get a full refund for the affected items, including delivery. This applies whether a TownMart rider or the merchant's own rider delivered it. Goods are your responsibility only once you have them and have given the rider your delivery code.",
          "If a cooked-food order arrives more than 30 minutes after the time shown at checkout because of the rider, you get the delivery fee back. Food that is unfit to eat is refunded in full.",
          "If you didn't receive an order but the rider says it was delivered, we check the delivery code, the rider's location and photos, and we contact you before deciding.",
        ],
      },
      {
        heading: "6. If you change your mind",
        body: [
          "You can return goods you no longer want within 7 days of delivery, or the longer time the merchant shows, if they are unused and can be sold again. You pay the cost of sending them back unless the merchant says otherwise. We refund the item price once the merchant gets the item back.",
          "For health and safety reasons, change-of-mind returns don't apply to:",
          [
            "Cooked food, fresh produce, chilled or frozen goods and other perishables.",
            "Opened underwear, swimwear, cosmetics and personal-care items.",
            "Items made or altered to your order.",
            "Digital codes and gift cards once revealed.",
          ],
          "This exception is only for change of mind. If any of these items is faulty, wrong, unsafe or not as described, sections 3 to 5 apply.",
        ],
      },
      {
        heading: "7. If you are not there to receive your order",
        body: [
          "The rider waits 10 minutes at your address and calls you twice. If you can't be reached, gave a wrong address, or refuse the order without a valid reason, the delivery fee is not refunded.",
          [
            "Packaged goods and groceries go back to the merchant and you are refunded for them, except chilled or frozen items that can't be sold again.",
            "Cooked food and fresh produce can't be resold, so they are not refunded.",
          ],
          "A valid reason includes an order that is wrong, damaged, late beyond the time shown, or not what you ordered. In that case sections 3 to 5 apply.",
        ],
      },
      {
        heading: "8. Services and bookings",
        body: [
          [
            "Cancel 24 hours or more before the start: full refund.",
            "Cancel later: you get the partial refund shown on the booking before you paid. The amount kept is never more than the provider's real loss from your late cancellation.",
            "No fee is kept if you cancel because of a death in the family or a hospital stay. Send us proof and we refund you within 5 working days.",
            "The provider cancels or doesn't turn up: full refund.",
            "The service isn't done as described, or causes damage: tell us within 7 days and we will look at it under our complaints process.",
          ],
        ],
      },
      {
        heading: "9. How and when you are paid",
        body: [
          "We pay refunds back the way you paid: to your card or bank account for online payments. For cash on delivery, we pay by bank transfer to the account you give us. We won't make you take store credit instead of a refund.",
          "We send an approved refund within 48 hours, and always within 7 working days. We confirm it to you in writing by email or SMS. Your bank may take a few more days to show it.",
          "If you used a coupon or discount, you get back what you actually paid for the item. See our Promotions & Coupon Terms.",
          "If you are charged twice, charged for something you didn't choose, or pay after an order was cancelled, we refund the payment in full within 7 working days.",
        ],
      },
      {
        heading: "10. If you don't agree with the merchant",
        body: ["The merchant has 48 hours to reply to your report. If they don't, or you can't agree, TownMart steps in and decides within 2 working days. See our Complaints & Disputes page for every step and how to take it further, including to the Federal Competition and Consumer Protection Commission (FCCPC)."],
      },
    ],
  },
  {
    slug: "complaints",
    version: FCCPC_UPDATE,
    title: "Complaints & Disputes",
    summary: "How to raise a complaint with TownMart, what happens next, how long each step takes, and where to go if you are still unhappy.",
    sections: [
      {
        heading: "1. How to complain",
        body: [
          "Complaining is free. Use whichever way suits you:",
          [
            "About an order or booking: open it from \"Your orders\" and choose \"Cancel, return or get help\". Add photos if you can. This is the fastest way, because the merchant sees it straight away.",
            "By email: {{company.support_email}}",
            "By phone or WhatsApp: {{company.support_phone}}, Monday to Saturday, 8am to 6pm (Lagos time).",
            "About your personal data: use the data request form at /legal/data-request, or write to our Data Protection Officer at {{company.dpo_email}}.",
          ],
          "Give your order number if you have one. You can complain about anything: an order, a delivery, a rider, a merchant, a service provider, a charge, or how TownMart itself treated you. Merchants and riders can use the same channels.",
        ],
      },
      {
        heading: "2. What happens next",
        body: [
          [
            "Straight away: you see your complaint on your order page. We confirm in writing, by email or SMS, within 48 hours at the latest, with a reference.",
            "Within 48 hours: the merchant replies in the order chat and offers a fix: a replacement, a partial refund or a full refund.",
            "If the merchant doesn't reply in time, or you don't accept their offer: TownMart steps in as the go-between. We hear both sides and decide within 2 working days.",
            "If you are owed money: TownMart pays the refund first, within the times in our Refund Policy, and recovers it from the merchant where they are at fault.",
            "If you disagree with our decision: ask for a review within 7 days. A different member of staff, who wasn't involved, looks at it again and replies within 5 working days.",
          ],
          "Complaints that don't concern a single order, such as about a rider's conduct or our service, are answered within 5 working days.",
        ],
      },
      {
        heading: "3. Our time limit",
        body: [
          "You will have our full answer within 15 working days of your complaint, and usually much sooner. If a case needs more time, for example because we are waiting for evidence, we tell you before the 15 days run out, explain why and give you a new date. That date is never more than 15 more working days away.",
        ],
      },
      {
        heading: "4. How we decide",
        body: [
          "We look at the order chat, your photos, the delivery code, the rider's pickup and delivery records and location, the merchant's packing label, and anything either side sends us. We apply our Refund & Returns Policy and the law. We explain our decision in writing.",
          "Delivery problems are handled the same way whoever delivered. If the merchant's own rider delivered your order, TownMart still deals with you and settles it with the merchant. You never have to deal with the rider or the merchant's insurer yourself.",
        ],
      },
      {
        heading: "5. Safety problems",
        body: ["If a product is unsafe, made you ill, or a rider or provider behaved in a threatening way, tell us at once by phone. We act straight away: we can pause the listing or the store while we look into it, and we report serious safety issues to the relevant authority. In an emergency, call 112 first."],
      },
      {
        heading: "6. If you are still unhappy",
        body: [
          "You can take your complaint further at any time. You don't have to finish our process first, and nothing in our terms stops you:",
          [
            "Federal Competition and Consumer Protection Commission (FCCPC), for consumer complaints: fccpc.gov.ng.",
            "Nigeria Data Protection Commission (NDPC), for complaints about your personal data: ndpc.gov.ng.",
            "Mediation, or a court with jurisdiction.",
          ],
          "If you ask, we send the FCCPC or NDPC our record of your complaint.",
        ],
      },
      {
        heading: "7. Our records",
        body: ["We keep a record of every complaint, what we decided and why, for six years. We use these records to fix recurring problems and to take action against merchants and riders who repeatedly let customers down."],
      },
    ],
  },
  {
    slug: "shipping",
    version: FCCPC_UPDATE,
    title: "Shipping & Delivery Policy",
    summary: "Who delivers your order, what it costs, how long it takes and what happens if something goes wrong.",
    sections: [
      { heading: "1. Where we deliver", body: ["We deliver to addresses in Mowe and the rest of Obafemi-Owode LGA, Ogun State. Checkout tells you if your pin is outside the area or too far from the merchant."] },
      {
        heading: "2. Who delivers",
        body: [
          "Each merchant uses one of two options, and checkout shows which:",
          [
            "TownMart delivery: a rider whom TownMart has checked and approved collects your order from the merchant.",
            "Merchant delivery: the merchant's own rider, registered with TownMart, brings it to you.",
          ],
          "You can also choose pickup where the merchant offers it. If you buy from several merchants, each part comes separately.",
        ],
      },
      { heading: "3. Fees and times", body: ["The delivery fee is worked out from the road distance between the merchant's shop and your delivery pin, at a rate per kilometre (currently ₦250 per km). You see it for each merchant before you pay. Delivery times shown at checkout are estimates. If no time was agreed, the merchant must deliver within 30 days, or you can cancel for a full refund."] },
      { heading: "4. Tracking and the delivery code", body: ["Follow your order from your order page, including the rider's progress once they have collected it. We text you a 4-digit delivery code. Give it to the rider only once you have your order. Giving the code confirms delivery."] },
      { heading: "5. If you are not there", body: ["The rider waits 10 minutes at your address and calls you twice. If you can't be reached, see section 7 of our Refund & Returns Policy for what is refunded."] },
      { heading: "6. Pickup", body: ["For pickup orders, the merchant tells you when your items are ready and where to collect them. Bring your order number."] },
      { heading: "7. Lost, late or damaged", body: ["Your order is at the merchant's or TownMart's risk until it is in your hands. If it is lost, damaged, stolen or late, report it from your order page. You get your money back under our Refund & Returns Policy, whichever option delivered it, and TownMart settles it with the merchant. See our Complaints & Disputes page for the timelines."] },
    ],
  },
  {
    slug: "promotions",
    title: "Promotions & Coupon Terms",
    summary: "How discounts, flash deals and coupon codes work on TownMart, for shoppers and sellers.",
    sections: [
      { heading: "1. Who runs a promotion", body: ["Most promotions are run by the seller named on the listing, who pays for the discount. TownMart may also run platform-wide promotions, which say so.", "The seller sets the discount, what it covers, when it starts and ends (Lagos time), and any limits. TownMart may end a promotion that breaks these terms."] },
      { heading: "2. Honest prices", body: ["A discounted price must be a real reduction from the price the item normally sells for on TownMart. Sellers must not raise a price just before a promotion to make the discount look bigger.", "Every promotion shows its real end date and time. TownMart does not show fake countdowns or fake stock warnings.", "Flash deals last no more than 72 hours."] },
      { heading: "3. How discounts are worked out", body: ["Each item gets the single best discount it qualifies for. A coupon code replaces that discount if the coupon is better, unless the seller allows the code to be combined, in which case it is taken off the already-discounted price.", "Prices never go below ₦0. Discounts are rounded to the nearest kobo. Delivery fees are not discounted unless the promotion says so.", "A minimum order means the value of that seller's items in your cart, before discounts."] },
      { heading: "4. Coupon codes", body: ["A code works only for the promotion it belongs to, during its dates, and up to any total or per-customer limit. Codes have no cash value and can't be exchanged or transferred for payment.", "We may refuse or reverse a discount obtained by fraud, by abusing limits (for example with several accounts), or because of an obvious pricing error, and will tell you why."] },
      { heading: "5. Refunds and returns", body: ["If you return a discounted item, you are refunded what you actually paid for it. If returning part of an order means you no longer meet a minimum order, the refund is reduced by the discount that no longer applies.", "Your rights under the Federal Competition and Consumer Protection Act 2018 are not affected by any promotion."] },
      { heading: "6. Changes and ending early", body: ["A seller may pause or end a promotion early. Orders already placed keep the price shown at checkout."] },
    ],
  },
  {
    slug: "prohibited-items",
    title: "Prohibited Items",
    summary: "What can't be sold or offered on TownMart.",
    sections: [
      {
        heading: "Not allowed",
        body: [
          [
            "Weapons, ammunition and explosives; illegal drugs and drug paraphernalia; prescription-only medicines and unregistered drugs or cosmetics (NAFDAC registration required where applicable).",
            "Counterfeit or stolen goods; items that infringe trademarks or copyright; government IDs, documents or uniforms.",
            "Live wild animals and protected species or their parts; human remains or organs.",
            "Adult content and services; gambling; financial products that need a licence you don't hold.",
            "Hazardous chemicals and anything banned from sale by Nigerian law or the Nigeria Customs Service import prohibition list.",
          ],
        ],
      },
      { heading: "Enforcement", body: ["Listings that break this policy are removed. Repeated or serious breaches lead to suspension and may be reported to the authorities."] },
    ],
  },
  {
    slug: "dpa",
    version: FCCPC_UPDATE,
    title: "Data Processing Agreement",
    summary: "How merchants, their riders and other processors must handle personal data they receive through TownMart, under the Nigeria Data Protection Act 2023.",
    sections: [
      { heading: "1. Roles", body: ["For order fulfilment, {{company.legal_name}} (TownMart) is the data controller. You process customer personal data on our behalf and only on our documented instructions. If you deliver with your own riders, you are responsible for making sure they follow this agreement too. The same terms apply to service companies that process data for TownMart, alongside their own contract with us."] },
      { heading: "2. What you may do", body: ["Use customer details only to fulfil and deliver orders, perform booked services, and handle returns and complaints for those orders."] },
      { heading: "3. Security", body: ["Keep customer data confidential, limit access to staff and riders who need it, don't copy it out of TownMart, and protect it with appropriate technical and organisational measures."] },
      { heading: "4. Breaches", body: ["Tell TownMart at {{company.dpo_email}} without undue delay, and within 24 hours, if you become aware of a personal data breach involving TownMart customers, so we can meet our 72-hour duty to notify the Nigeria Data Protection Commission."] },
      { heading: "5. Retention and deletion", body: ["Delete or return customer data when you no longer need it for the order, and in any case on request or when you stop selling on TownMart, unless the law requires you to keep it."] },
      { heading: "6. Sub-processors and transfers", body: ["Do not pass customer data to anyone else, or transfer it outside Nigeria, without TownMart's written permission."] },
      { heading: "7. Helping with requests", body: ["Help TownMart answer requests from people exercising their data rights, and pass on any such request or complaint you receive within 2 working days."] },
      { heading: "8. Marketing", body: ["Don't use customer details for marketing unless the customer has separately and freely agreed to hear from you."] },
      { heading: "9. Audits", body: ["Give TownMart the information it reasonably needs to show compliance with this agreement and the NDPA."] },
    ],
  },
  {
    slug: "acceptable-use",
    title: "Acceptable Use Policy",
    summary: "What you must not do on TownMart.",
    sections: [
      {
        heading: "Don't",
        body: [
          [
            "Commit or attempt fraud, including fake orders, chargeback abuse or using someone else's payment details.",
            "Post fake, paid-for or misleading reviews, or review your own business.",
            "Harass, threaten or discriminate against other users, sellers or staff.",
            "Contact customers or sellers outside TownMart to avoid fees, or use their details for anything except the order.",
            "Scrape the site, overload it, probe it for weaknesses without permission, or get around rate limits and security checks.",
            "Upload malware, or content that is illegal or infringes someone's rights.",
          ],
        ],
      },
      { heading: "What happens if you do", body: ["We may remove content, cancel orders, suspend or close accounts, and report illegal activity to the authorities. We tell you why unless the law or an investigation prevents it."] },
      { heading: "Reporting security issues", body: ["If you find a security problem, email {{company.support_email}}. Please give us reasonable time to fix it before telling anyone else."] },
    ],
  },
  {
    slug: "accessibility",
    title: "Accessibility Statement",
    summary: "How we make TownMart usable for everyone, and how to tell us when it isn't.",
    sections: [
      { heading: "Our aim", body: ["We want everyone to be able to shop and sell on TownMart, including people who use screen readers, keyboard navigation, magnification or slow connections. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA."] },
      { heading: "What we do", body: [["Pages work with a keyboard and have visible focus.", "Images have text alternatives and colour is never the only way information is shown.", "Text can be enlarged without breaking the layout, and the site works on small phone screens.", "Pages are kept light so they load on slower mobile data."]] },
      { heading: "Known limits", body: ["Some seller-uploaded images and descriptions may not have good text alternatives. We remind sellers to add them."] },
      { heading: "Tell us", body: ["If something doesn't work for you, email {{company.support_email}} or call {{company.support_phone}}. We aim to reply within 5 working days."] },
    ],
  },
  {
    slug: "company",
    version: FCCPC_UPDATE,
    title: "Company Information",
    summary: "Who runs TownMart, how to reach us and who regulates us.",
    sections: [
      { heading: "Registered company", body: [["Registered name: {{company.legal_name}}", "RC number: {{company.rc_number}}", "Registered address: {{company.address}}", "Where we operate: Mowe and the rest of Obafemi-Owode LGA, Ogun State"]] },
      { heading: "Contact", body: [["Customer support and complaints: {{company.support_email}}, {{company.support_phone}}, Monday to Saturday, 8am to 6pm (Lagos time)", "Data Protection Officer: {{company.dpo_name}}, {{company.dpo_email}}"], "See our Complaints & Disputes page for how we handle complaints and how long each step takes."] },
      { heading: "Regulators", body: [["Consumer protection: Federal Competition and Consumer Protection Commission (FCCPC), fccpc.gov.ng", "Data protection: Nigeria Data Protection Commission (NDPC), ndpc.gov.ng"]] },
    ],
  },
];

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The template as HTML for `legal_documents.body_html`. */
export function templateHtml(t: LegalTemplate): string {
  return t.sections
    .map((s) => {
      const body = s.body.map((b) => (Array.isArray(b) ? `<ul>${b.map((li) => `<li>${escapeHtml(li)}</li>`).join("")}</ul>` : `<p>${escapeHtml(b)}</p>`)).join("");
      return `<h2>${escapeHtml(s.heading)}</h2>${body}`;
    })
    .join("");
}
