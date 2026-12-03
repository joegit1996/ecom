# 4Sale Ecommerce — Product Brief

## What It Is

- A mobile-first ecommerce vertical embedded as a webview inside the 4Sale iOS and Android apps
- Sells **new consumer electronics** (primarily smartphones) through verified third-party merchants
- Currency is **KWD** throughout; designed exclusively for the Kuwaiti market
- Positioned as the new-goods layer within 4Sale's broader classifieds ecosystem
- Experience leans editorial — closer to a branded storefront than a traditional product listing

---

## Features

### 1. Home Feed
The entry point. A curated, scrollable feed that surfaces discovery content in a fixed editorial order.

- **Hero banner** — full-width card spotlighting the latest flagship product family; taps through to its family page
- **"New this week" badge** — live signal on the hero to indicate recency
- **Category quick-nav** — horizontal icon strip (Phones, Laptops, Audio, Wearables, Gaming, Cameras, TVs, Accessories) with a "See all" link
- **Weekly offers strip** — a featured deal banner (hardcoded to the biggest active promotion) plus a 2×2 quick-deals grid showing discount %, product name, and current price
- **Product families rail** — horizontal scroll of family cards showing artwork, model count, brand count, and starting price
- **Shop by brand strip** — brand logo chips for Apple, Samsung, Google, Nothing, OnePlus, Xiaomi, Honor; each links to that brand's dedicated page
- **Just landed grid** — 2-column grid of newest products
- **Trusted merchants rail** — horizontal scroll of merchant shop cards with name, location, and verified badge
- **Marketplace bridge callout** — a card linking users to 4Sale's classifieds for pre-owned phones, cars, and homes; positions ecommerce as new-goods-only

---

### 2. Search
Global search querying products, families, and shops in a single pass.

- **Live results** — updates as you type with a total result count
- **Grouped results** — separated into Families, Products, and Shops sections, each with its own count
- **Empty state** — shows recent searches (history) and a "popular now" chip strip before the user types
- **No-results state** — friendly message with category shortcut chips to redirect the user
- **Cross-entity scope** — a single query can surface a product, its parent family, and the shop that sells it simultaneously

---

### 3. Categories & Browse
Products are organised into 8 categories. Each category has its own page.

- **Brand filter strip** — logo chips for every brand present in that category; tap to filter
- **Sticky filter/sort bar** — always visible while scrolling; shows active filter count badge
- **Filter sheet** (bottom drawer) — price range slider, in-stock toggle, colour family multi-select (Black, White, Titanium, Blue, Green, Violet), storage size multi-select, brand multi-select
- **Sort options** — Featured, Newest, Price low→high, Price high→low, Highest rated
- **2-column product grid** — cards showing product image, brand, name, price, and discount badge if applicable

---

### 4. Product Families
Groups multiple models of the same product line (e.g. iPhone 17 = Pro, Pro Max, base, Plus).

- **Editorial hero** — full-screen brand artwork with eyebrow, family name, and tagline
- **Quick-facts strip** — model count, starting price, average rating across all models in the family
- **Model line-up** — every variant as a tappable card showing product image, name, tagline, colour swatches, star rating, and base price
- **"Compare models" CTA** — surface-level prompt to compare all specs side by side
- **Editorial story** — rich content blocks (see Feature 6) that tell the product's narrative after the line-up
- **Brand link** — footer strip linking to the parent brand's page

---

### 5. Product Detail Page
The most detailed page in the product. Full purchase decision flow in a single scroll.

**Visual & Configuration**
- Full-screen hero image that reacts live to colour selection (background colour + product artwork updates)
- Colour thumbnail strip below the hero (mini gallery)
- **Colour picker** — visual swatches with active ring indicator and live colour name label
- **Storage picker** — grid of options, each showing the size and any price delta vs. the base price
- **Dynamic price** — recalculates instantly on every colour/storage change

**Pricing & Trust**
- Full price with strikethrough compare-at price if on sale
- **Tabby instalment line** — shows the per-payment amount for 4× interest-free pay-later
- Star rating with review count
- Breadcrumb navigation (Home / Category / Brand)
- Product badges ("New", "Editor's Pick", etc.) pinned over the hero

**Purchase Utilities**
- **Trade-in toggle** — "Trade in your old phone — instant credit up to 120 KD"; opt-in switch
- **Delivery info block** — live stock status, free delivery with expected date (tomorrow or N days), 14-day returns, and authenticity guarantee by 4Sale
- **Quick-facts strip** — 4 key specs auto-pulled from the spec sheet (Chip, Camera, Battery, Display)
- **Sticky "Add to bag" bar** — fixed at bottom of screen showing selected colour, storage, price, and add button
- **Add-to-bag toast** — animated confirmation banner with product thumbnail, name, storage, and a "View" shortcut to cart

**Discovery**
- **Full spec sheet** — grouped by spec category (Chip, Camera, Battery, Display, etc.) in a clean key-value layout
- **Sold-by merchant card** — shows the shop name, rating, and establishment year; links to their storefront
- **"More in family" rail** — other models in the same product family
- **"You might also like" grid** — other products in the same category from different families

---

### 6. Rich Editorial Content
Modular story-telling blocks used on product and family pages. Each block is a discrete design unit.

| Block | Purpose |
|---|---|
| **Hero** | Full-screen artwork, eyebrow text, title, tagline — opens every product/family story |
| **Feature** | Eyebrow + headline + body copy + optional stat callout (e.g. "A19 Pro chip") |
| **Sticky scroll** | Multi-step narrative; each step advances as you scroll down the page |
| **Parallax** | Layered image with a caption; depth effect on scroll |
| **Compare** | Side-by-side spec table — our product vs. a competitor |
| **Variant showcase** | Highlights colour options in an editorial layout |
| **Quote** | Pull-quote format with author attribution |
| **Video** | Placeholder section for a product video with runtime label |

---

### 7. Brand Pages
Each major brand (Apple, Samsung, Google, Nothing, OnePlus, Xiaomi, Honor) has a fully themed, branded page.

- **Full-screen branded hero** — brand colour palette, logo, tagline, hero headline, product + family count
- **Parallax scroll effect** on the hero (scale + fade as you scroll past)
- **Product showcase** — horizontal snap-scroll of product tiles in the brand's colour theme, with product name, price, and badge
- **Families rail** — all product families from that brand
- **Brand story section** — editorial headline, body copy, and a stat grid (e.g. founded year, key specs, device count)
- **"Brand in three" pillars** — three defining features of the brand rendered as tall editorial cards with a numbered title, stat, and description
- **Browse section** — full product grid with category tab chips, filter sheet, and sort control
- **Editorial pull-quote** — press quote (e.g. Wired, Engadget) for applicable brands

---

### 8. Shop Pages (Merchant Storefronts)
Each verified merchant has a dedicated page. 4Sale acts as the marketplace layer; merchants fulfil and ship.

- **Branded hero** — merchant name in large type, location, establishment year, verified badge, and star rating with review count; parallax scroll effect
- **"Follow" and "Message" actions** — social-style interaction buttons on the hero
- **Categories carried** — chip strip showing every category that shop stocks
- **Brand filter strip** — logos of every brand the shop sells; tap to filter the grid
- **Sticky filter/sort bar** — same filter/sort system as category pages (price, colour, storage, in-stock, sort)
- **Product grid** — filtered and sorted product cards
- **Shop story** — narrative text about the merchant plus a 4-stat grid (years in business, verified reviews, buyer rating, categories)
- **Other shops rail** — discovery row of competing/complementary merchants

---

### 9. Deals Page
A single destination for all active discounts.

- **Biggest deal spotlight** — hero banner for the highest-% discount product, showing the % off, original price, and sale price
- **All deals grid** — remaining discounted products sorted by discount percentage, highest first
- **Aggregate savings** — header shows total number of deals and total KD savings available across all active offers

---

### 10. Cart
The bag screen before checkout. Supports items from multiple merchants in a single cart.

**Item Management**
- **Item list** — each item shows product image (in selected colour), brand, name, colour + storage summary, line total, and delivery ETA
- **Quantity controls** — inline +/− stepper per item; removing the last unit removes the item with an animated exit
- **Remove item** — individual remove link per item

**Multi-Vendor Grouping**
- Items are **grouped by seller** — each merchant's items appear under their shop name as a labelled section
- Each seller group shows its own **delivery ETA and shipping status** independently (sellers have different fulfilment timelines)
- **Per-seller shipping calculation** — free shipping threshold (200 KD) is evaluated per seller group, not on the total cart; a user buying from two shops may pay shipping on one but not the other
- **Partial availability handling** — if one seller's item goes out of stock between adding to cart and checkout, the rest of the cart from other sellers proceeds unaffected; the user is notified item-by-item, not order-wide
- **Seller card per group** — verified badge, rating, and a link to the shop storefront shown at the top of each group so the user knows who is fulfilling that portion
- At checkout, the system generates **one transaction for the buyer** but routes fulfilment as **separate sub-orders** to each respective seller

**Pricing & Checkout**
- **Promo code field** — text input + "Apply" button (codes apply at the platform level, not per seller)
- **Price summary** — subtotal, shipping (per seller group, consolidated in the summary), VAT included note, and order total
- **Tabby line** on the total — shows the 4× instalment amount
- **Trust signals** — 14-day returns, authenticity, buyer protection shown as three icon tiles
- **Sticky checkout bar** — fixed footer with total price and "Checkout" CTA
- **Empty cart state** — illustrated empty state with a "Shop phones" shortcut

---

### 11. Checkout (3-Step Flow)
Linear stepped flow: Contact → Delivery → Payment. Each step is animated in/out.

**Step 1 — Contact**
- Email, mobile number (pre-labelled +965), first name, last name
- SMS order updates opt-in checkbox (on by default)

**Step 2 — Delivery**
- Kuwait address form: Governorate, Area, Block, Street, Building, Floor/Apartment (optional)
- Three delivery options (radio cards):
  - **4Sale Express** — next day, 10am–1pm, Kuwait City, free
  - **Standard shipping** — 2–3 days, all Kuwait, free
  - **Pickup** — ready in 2 hours from a named store location, free

**Step 3 — Payment**
- Four payment methods (radio cards):
  - **KNET** — Kuwait's local debit network
  - **Credit/debit card** — Visa, Mastercard, Amex; card entry fields appear conditionally
  - **Apple Pay** — confirmed with Face ID
  - **Tabby** — 4 interest-free payments
- Final CTA button shows "Place order · [total]" with the live total

**Order Confirmation**
- Animated success checkmark
- Generated order number (format: 4S-XXXXX)
- Expected delivery window, payment method confirmed
- Receipt-by-email note
- Two CTAs: "Back to shop" and "Track order" (links to Account)

---

### 12. Account
A lightweight account area covering order history and settings.

- **Profile header** — user's first name, member-since year, total order count
- **Quick-action tiles** — Addresses, Payment methods, Support
- **Recent orders list** — each order shows product image (in ordered colour), order status badge (In transit / Delivered), order ID, product name, delivery date, and total
- **Settings rows** — Notifications (with current preference shown), Language, Sign out

---

### 13. Filter & Sort System (Cross-Cutting)
Applied consistently across Category, Brand, and Shop pages.

- **Filter sheet** (bottom drawer) — price range slider, in-stock toggle, colour family multi-select, storage size multi-select, brand multi-select
- **Sort** — Featured, Newest, Price low→high, Price high→low, Highest rated
- **Brand strip** — quick-toggle logo chips above the grid for brand-level filtering without opening the full sheet
- **Active filter count badge** on the filter button shows how many filters are currently applied
- **Reset** — single tap to clear all active filters and return to default view
- **Live result count** updates in real time as filters change

---

## Business Model Signals (from the prototype)

- **Marketplace model** — 4Sale does not hold inventory; verified merchants list and fulfil orders
- **Verified merchant programme** — shops carry a verified badge; trust is a platform promise
- **Authenticity guarantee** — 4Sale vouches for product authenticity across all listings
- **Buyer protection** — platform-level protection, not merchant-level
- **Pay-later integration (Tabby)** — 4× instalments surfaced at every price touchpoint (PDP, cart, checkout)
- **Trade-in programme** — instant credit up to 120 KD toward a new purchase
- **Free delivery threshold** — orders above 200 KD ship free; below that, 3 KD flat
- **14-day returns** — platform-wide return window
- **Cross-sell to classifieds** — the home page explicitly bridges new-goods buyers to the 4Sale pre-owned marketplace, increasing platform stickiness

---

---

## Future Iterations

### F1. Order Tracking
Post-purchase visibility is the #1 driver of buyer trust in marketplace models. The current account page shows a static status label; this needs to become a live tracking experience.

- **Order status timeline** — linear step-by-step view: Placed → Confirmed by seller → Dispatched → Out for delivery → Delivered; each step timestamped
- **Push notifications** — opt-in alerts fired at every status transition; delivery day reminder in the morning; "your order is nearby" when driver is close
- **Map-based last-mile tracking** — live map view showing driver location once the order is out for delivery (requires integration with seller's or 4Sale's delivery partner API)
- **Estimated delivery window** — narrow time window (e.g. 10am–1pm) that tightens as delivery approaches
- **Proof of delivery** — photo confirmation shown in the order detail once marked delivered
- **Multi-seller order view** — since one checkout can produce sub-orders across multiple sellers, the tracking screen needs to surface each sub-order separately with its own timeline, seller label, and ETA
- **Deep link from notification** — tapping a push notification opens directly to the relevant sub-order timeline, not the account home

---

### F2. Customer Support & Post-Purchase Resolution
The hardest problem in a marketplace model: sellers fulfil independently, but the buyer's trust relationship is with 4Sale, not the individual merchant. 4Sale needs to own the support experience even when fulfilment is the seller's responsibility.

**The structural challenge**
- Buyers will contact 4Sale regardless of which seller caused an issue
- Sellers have varying response times and service quality
- 4Sale needs visibility into seller fulfilment to intervene when necessary
- Returns and refunds must be orchestrated at the platform level even if physically handled by the seller

**In-app support entry points**
- **"Get help" on every order** — a support CTA directly on the order detail page; contextually aware of the order status (e.g. "late delivery" option only appears if ETA has passed)
- **Quick issue categorisation** — pre-defined issue types: Order late / Wrong item received / Item damaged / Missing item / Want to return / Other; routes the user to the right flow without a free-text field first
- **Support access from Account** — a dedicated Support tile (already present as a stub) that lists open cases and allows new case creation

**Automated first-line flows**
- **"Where is my order?" bot** — auto-checks order tracking status and surfaces the latest update before escalating to a human; resolves the majority of "WISMO" (Where Is My Order) contacts without agent involvement
- **Return initiation flow** — step-by-step return request: select item → select reason → confirm condition → choose refund method; generates a return label or drop-off instruction depending on the seller's return policy
- **Refund status tracker** — once a return is accepted, a live status (Return requested → Seller confirmed → Item in transit → Refund processed) visible inside the order detail

**Escalation model**
- Tier 1 (automated): WISMO, tracking updates, return initiation
- Tier 2 (seller response): 4Sale routes the issue to the seller with a defined SLA (e.g. respond within 4 hours); buyer sees "we've contacted the seller" message
- Tier 3 (4Sale intervention): if seller misses the SLA or the buyer escalates, 4Sale support agent takes ownership; can issue platform credits, force refunds, or delist the seller
- **Live chat or async messaging** — in-app thread per order case; buyer and 4Sale agent (or seller) exchange messages in one place; no need to leave the app for WhatsApp or email

**Seller accountability signals (visible to buyers)**
- Seller response rate and average resolution time shown on the shop page
- Fulfilment rate (% orders shipped on time) as a metric on the verified badge

---

### F3. Wishlist & Saved Items
- **Save to wishlist** from any product card or PDP — heart icon; persists across sessions
- **Wishlist page** in Account — grid of saved items with current price, stock status, and quick "Add to bag"
- **Price drop alert** — opt-in per saved item; push notification when the price drops below the saved price
- **Back-in-stock alert** — opt-in on out-of-stock items; notified when the seller restocks
- **Share wishlist** — generate a shareable link (useful for gifting context, common in Gulf markets)

---

### F4. Reviews & Ratings (User-Generated)
Currently ratings and review counts are seeded data. A real UGC layer is needed for trust at scale.

- **Verified purchase reviews only** — review prompt triggered X days after delivery confirmation; only buyers who completed the order can submit
- **Review form** — star rating (1–5), optional text, optional photo upload; pre-populated product name and variant (colour, storage)
- **Review display on PDP** — aggregate star rating with review count; most recent and most helpful reviews shown; filter by star rating
- **Seller rating** — separate from product rating; buyer rates the seller on dispatch speed, packaging, and accuracy; surfaces on the shop page
- **Review moderation** — platform-side review approval before publishing (important for a new marketplace to prevent abuse)
- **Seller response** — sellers can publicly reply to reviews; builds accountability

---

### F5. Product Comparison Tool
There is already a "Compare models" CTA stub on the family page. This needs to be built out.

- **Compare up to 3 products** — user pins products from any page (PDP, family, category); a floating compare bar appears at the bottom
- **Side-by-side spec table** — all spec groups shown in aligned rows; cells highlight where one product is superior
- **Price and availability row** — shows current price, stock status, and delivery ETA per product
- **Add to bag from compare** — buy button per column so the user never has to navigate back
- **Cross-family comparison** — not limited to the same family; compare iPhone 17 Pro vs Galaxy S26 Ultra vs Pixel 9 Pro

---

### F6. Notifications Centre
- **In-app inbox** — a dedicated notifications tab showing all platform messages: order updates, deal alerts, price drops, back-in-stock, new arrivals from followed shops
- **Notification preferences** — granular opt-in/out per notification type (orders, deals, followed shops, price drops)
- **Followed shops feed** — users who tapped "Follow" on a shop page receive notifications when that shop adds new products or runs a promotion
- **New product drop alerts** — opt-in to be notified when a specific upcoming product (e.g. unreleased model) goes live on the platform

---

### F7. 4Sale Wallet
- **Wallet balance** — a credit balance in the user's account; funded by returns, trade-in credits, and promotional grants
- **Credits at checkout** — wallet balance shown at the payment step and optionally applied; can partially or fully offset the order total
- **Trade-in credit flow** — the existing trade-in toggle on the PDP needs a real backend: device assessment, credit valuation, and credit issued to wallet before or at checkout; credit is tied to the wallet, not the session

---

### F8. Seller Tools & Transparency (Platform Health)
Back-of-house infrastructure that directly surfaces in the buyer experience and order operations.

**Order Notifications & Status Updates**
- **Seller-side order alerts** — when a buyer places an order, the seller receives an immediate notification (push + in-app + email) with order details, product, variant, delivery address, and required dispatch deadline
- **Seller confirmation step** — seller must explicitly confirm the order within a defined window (e.g. 2 hours); if they miss it, the buyer is automatically notified and offered a cancellation or alternative seller
- **Dispatch notification** — seller marks the order as dispatched and inputs a tracking number or handoff to 4Sale logistics; this triggers the buyer-side "your order is on its way" push notification
- **Status sync to buyer** — every seller action (confirmed, packed, dispatched, delivered) immediately updates the buyer's order timeline and fires the corresponding push notification; no manual refresh required
- **Delivery exception alerts** — if the seller flags a delay, damaged item at pack stage, or out-of-stock after payment, both sides are notified immediately with resolution options surfaced in-app
- **SLA clock visible to sellers** — seller dashboard shows a live countdown to their dispatch deadline per order; orders approaching the deadline are flagged in red; missed SLAs are escalated to 4Sale automatically
- **Buyer-to-seller messaging** — scoped, in-app thread per order (not a general chat); buyer can ask the seller a pre-shipment question; message history accessible by 4Sale support if a dispute arises

**Platform Health**
- **Seller SLA dashboard** — 4Sale monitors dispatch time, confirmation rate, cancellation rate, and return rate per seller; sellers who fall below thresholds receive warnings or lose verified status
- **Inventory sync** — real-time stock levels from seller feed; prevents overselling and "in stock" inaccuracies surfacing to buyers
- **Sponsored listings** — sellers can pay for elevated placement in category and search results; clearly labelled as "Sponsored" to buyers; revenue stream for 4Sale
- **Seller onboarding flow** — a self-serve portal for merchants to list products, set prices, upload inventory, and configure delivery options; prerequisite for scaling beyond the current seeded catalogue

---

*Prototype built as a webview for 4Sale iOS/Android. All prices in KWD.*
