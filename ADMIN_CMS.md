# Admin CMS — Content Spec

Defines every editable surface in the app: the CRUD entities that back the storefront, the polymorphic rich blocks, and the per-page static strings. Section names below are canonical — admin UI, code, and analytics should all use these.

---

## 1. Entities (CRUD collections)

Six top-level collections. Each row is a full CRUD entity in the admin.

### 1.1 Product
Core catalog item. Referenced by Family, Shop, Cart, Deals, Search.

| Field | Type | Notes |
|---|---|---|
| id | slug | URL, `/p/:id` |
| familyId | ref → Family | Required |
| shopId | ref → Shop | Required (single seller) |
| brand | ref → Brand.displayName | String today; treat as ref |
| category | ref → Category | Required |
| name | text | e.g. "iPhone 17 Pro Max" |
| tagline | text | Editorial one-liner |
| price | number (KWD) | |
| compareAt | number (KWD, optional) | Triggers deal treatment |
| rating | number | 0–5 |
| reviewCount | number | |
| colors[] | Variant[] | id, name, hex, hex2?, ring? |
| storage[] | StorageOption[] | size, delta price |
| specs[] | Spec[] | group, label, value |
| media | ProductMedia | bg, fg, accent, brand key, image path |
| rich[] | RichBlock[] | See §2. Ordered |
| badges[] | text[] | e.g. "New", "Editor's pick" |
| inStock | boolean | |
| deliveryDays | number | 1 = tomorrow |

### 1.2 Family
Line-up grouping (e.g. iPhone 17, iPad Pro). Rendered on `/f/:id`.

| Field | Type | Notes |
|---|---|---|
| id | slug | |
| brand | ref → Brand | |
| name | text | "iPhone 17" |
| tagline | text | |
| eyebrow | text | Small kicker above name |
| heroPalette | color[3] | bg, fg, accent |
| heroArtwork | enum | aurora \| grid \| orbit \| wave \| monolith \| prism |
| productIds[] | ref → Product[] | Ordering matters |
| rich[] | RichBlock[] | See §2 |

### 1.3 Shop
Seller storefront. Rendered on `/s/:id`.

| Field | Type | Notes |
|---|---|---|
| id | slug | |
| name | text | |
| location | text | |
| established | number (year) | |
| rating | number | |
| reviewCount | number | |
| tagline | text | |
| palette | color[2] | bg, fg |
| categories[] | ref → Category[] | Carried departments |
| productIds[] | ref → Product[] | Featured (source of truth is Product.shopId) |
| story | long text | |
| verified | boolean | |
| heroImage | image (optional) | |

### 1.4 Category
Taxonomy. Rendered on `/c/:id` and in nav.

| Field | Type | Notes |
|---|---|---|
| id | slug | |
| name | text | |
| count | number | Denormalized display count |
| accent | color | Chip / icon tint |

### 1.5 Brand
Brand landing page theme + editorial. Rendered on `/brand/:slug`. Currently lives in `Brand.tsx` `THEMES` map — move to data.

| Field | Type | Notes |
|---|---|---|
| slug | slug | |
| displayName | text | |
| bg / fg / accent | color | Theme palette |
| tagline | text | e.g. "Think different." |
| hero | text | Multi-line headline (`\n` allowed) |
| heroImage | image (optional) | Override default; falls back to first product image |
| logoAsset | image | SVG mark |
| story.title | text | Multi-line |
| story.body | long text | |
| story.image | image (optional) | Full-bleed band |
| story.stats[] | { value, label }[] | 0–4 entries |
| pillars[] | Pillar[] | 3 items — title, body, stat, image (optional) |
| editorialQuote | { text, author } (optional) | |

### 1.6 Promo / Marketing Slot
Not yet a collection but should be. Powers Home banners, Deals hero, Marquee.

| Field | Type | Notes |
|---|---|---|
| id | slug | |
| slot | enum | `home-hero` \| `home-offer` \| `deals-hero` \| `marquee` \| `home-still-looking` |
| headline | text | |
| sub | text | |
| eyebrow | text | |
| ctaLabel | text | |
| ctaHref | url | |
| startsAt / endsAt | datetime | Scheduling |
| priority | number | Ties broken by lower = higher |
| active | boolean | |

---

## 2. Rich Blocks (polymorphic children of Product & Family)

Reorderable list. Kind determines schema. Admin should present as a block editor.

| Kind | Canonical name | Fields |
|---|---|---|
| `hero` | Rich Hero | eyebrow, title (multi-line), sub, palette[3], artwork enum |
| `sticky` | Sticky Story | anchorLabel, palette[2], steps[] { title, body, image } |
| `parallax` | Parallax Banner | title, caption, palette[2], layers[] |
| `feature` | Feature Chapter | eyebrow, title, body, stat { value, label } (optional), palette[2] |
| `compare` | Compare Table | title, palette[2], rows[] { label, ours, theirs } |
| `video` | Video Card | caption, runtime, palette[2] (video source TBD) |
| `variantShow` | Variant Showcase | title, palette[2] |
| `quote` | Editorial Quote | text, author, palette[2] |

---

## 3. Page-level Section Registry

Each page's zones get a canonical name. Data-sourced sections need no editing (they render entity content). Static-copy sections listed with their editable strings.

### 3.1 Home Page — `/`
- **Featured Family Hero** — data (Family) + `eyebrow` string, `ctaLabel`
- **Category Quick Nav** — data (Category)
- **Offer Banner** — Promo Slot `home-offer`
- **Just Landed Rail** — data (Product filter)
- **Categories Rail** — data + `sectionTitle`, `seeAllLabel`
- **Product Families Rail** — data + `sectionTitle`, `seeAllLabel`
- **Shop by Brand Rail** — data + `sectionTitle`, `seeAllLabel`
- **Trusted Merchants Rail** — data (Shop) + `sectionTitle`, `seeAllLabel`
- **Still Looking Panel** — Promo Slot `home-still-looking`

### 3.2 Categories Index — `/categories`
- **Page Header** — `title`, `description`
- **Category Grid** — data

### 3.3 Category Detail — `/c/:slug`
- **Category Header** — data
- **Sibling Category Carousel** — data
- **Sticky Filter/Sort Bar** — global strings (§4.1)
- **Product Grid** — data
- **Empty State** — global strings (§4.2)

### 3.4 Brands Index — `/brands`
- **Page Header** — `title`, `description`
- **Brand Grid** — data (Brand)

### 3.5 Brand Detail — `/brand/:slug`
- **Brand Hero** — Brand.hero, tagline, heroImage
- **Product Showcase Rail** — data (Products where brand matches)
- **Families Rail** — data (Family where brand matches)
- **Brand Story Block** — Brand.story
- **Brand Pillars Carousel** — Brand.pillars (+ header string "[Brand], in three.")
- **Browse Block** — data + `sectionTitle` "Shop [Brand]"
  - **Category Chips**
  - **Sticky Filter/Sort Bar** (§4.1)
  - **Product Grid**
- **Editorial Quote** — Brand.editorialQuote
- **Shop Back CTA** — `eyebrow`, `headline`, `ctaLabel`, `ctaHref`

### 3.6 Shops Index — `/shops`
- **Page Header** — `title`, `description`
- **Shop Grid** — data

### 3.7 Shop Detail — `/s/:id`
- **Shop Hero** — Shop.name/tagline/rating/etc.
- **Shop Actions** — `followLabel`, `messageLabel`
- **Categories Carried Strip** — data + `sectionTitle`
- **Brand Filter Strip** — data + `sectionTitle`
- **Sticky Filter/Sort Bar** (§4.1)
- **Product Grid**
- **Shop Story Panel** — Shop.story + `eyebrow` "The story"
- **Stat Grid** — computed (years, reviews, rating, categories)
- **Other Shops Rail** — data + `sectionTitle`

### 3.8 Families Index — `/families`
- **Page Header** — `title`, `description`, breadcrumb labels
- **Category Filter Chips** — data + `allLabel` "All families"
- **Family Grid** — data
- **Empty State** — `emoji`, `title`, `body`

### 3.9 Family Detail — `/f/:id`
- **Family Hero** — Family.rich[0] (hero block) + Family fields
- **Quick Facts Strip** — computed (model count, starting price, avg rating) + labels
- **Model Selector** — data + `sectionTitle` "Choose your model"
- **Line-up Rail** — data + `sectionTitle` "The [Family] line-up"
- **Compare CTA Card** — `title` "Not sure which model?", `body`, `ctaLabel`
- **Rich Content Blocks** — Family.rich[1..] (see §2)
- **More From Brand Rail** — data + `sectionTitle`

### 3.10 Product Detail — `/p/:id`  *(the iPhone 17 Pro Max reference page)*
Section names in order:
- **Breadcrumb** — home/category/brand labels
- **Product Header** — name, brand, tagline, badges (data)
- **Price Block** — price, compareAt, Tabby template (`tabbyTemplate` = "or {n} KD × 4 with Tabby")
- **Rating Chip** — rating, reviewCount
- **Quick Facts Strip** — top specs (data)
- **Colour Picker** — data + `label` "Colour"
- **Storage Selector** — data + `label` "Storage"
- **Trade-In Toggle** — `title`, `sub` "Instant credit up to 120 KD"
- **Delivery Block** — `deliveryTemplate`, `returnsCopy` "14-day returns · Authentic guarantee by 4Sale"
- **Sold-By Card** — data (Shop)
- **Rich Content Blocks** — Product.rich[] (see §2). Each block gets an anchor id.
- **Full Specification** — data + `eyebrow`, `title` "The details, for the details-obsessed."
- **More in Family Rail** — data + `sectionTitle` "More in [Family]"
- **You Might Also Like Rail** — data + `sectionTitle`
- **Sticky Buy Bar** — `ctaLabel` "Add to bag"
- **Add-to-Bag Toast** — `title` "Added to bag", `viewLabel`

### 3.11 Search — `/search`
- **Search Field** — `placeholder`, `clearLabel`
- **Recent Searches** — data (`recentSearches`) + `sectionTitle`
- **Popular Suggestions** — data (`searchSuggestions`) + `sectionTitle`
- **No Results** — `titleTemplate` 'Nothing for "{q}"', `body`, `suggestChips[]`
- **Result Sections** — `sectionTitles` (Families, Products, Shops)

### 3.12 Deals — `/deals`
- **Page Header** — `title` "Offers this week", `descriptionTemplate`
- **Biggest Deal Banner** — data + `eyebrow`, `ctaLabel` "Shop deal"
- **Deals Grid** — data + `sectionTitle` "All deals"
- **Empty State** — `body`

### 3.13 Cart — `/cart`
- **Cart Header** — `title` "Your bag", `emptyLabel`
- **Empty State** — `emoji`, `title`, `body`, `ctaLabel`, `ctaHref`
- **Line Items** — data
- **Promo Code Row** — `title`, `placeholder`, `applyLabel`
- **Order Summary** — labels: Subtotal, Shipping, VAT (`vatSubLabel` "Included"), Total; `tabbyTemplate`; `shippingFreeLabel`; `freeShippingThreshold`
- **Reassurance Grid** — 3 tiles: label + body (returns / authentic / buyer protection)
- **Sticky Checkout Bar** — `totalLabel`, `ctaLabel` "Checkout"

### 3.14 Checkout — `/checkout`
- **Page Header** — `title` "Almost yours", `backLabel`
- **Stepper** — labels [Contact, Delivery, Payment]
- **Empty State** — `body`, `ctaLabel`
- **Confirmation** — `title`, `body`, `nextStepsTitle`

### 3.15 Account — `/account`
- **Account Header** — `title` "Your account", user (auth-sourced), `memberSinceTemplate`
- **Quick Actions Grid** — 3 tiles: label (`addressesLabel`, `paymentLabel`, `supportLabel`)
- **Recent Orders** — data (Orders — future entity) + `sectionTitle`, `seeAllLabel`
- **Settings List** — labels: `notificationsLabel/Sub`, `languageLabel/Sub`, `signOutLabel`

---

## 4. Global Strings

Reusable text pulled by multiple pages. Should live in one localizable dictionary.

### 4.1 Filter/Sort Bar
- `filterLabel` "Filter"
- `inStockLabel` "In stock"
- `sortOptions` { featured, newest, priceAsc, priceDesc, rating } — display labels
- `resultsTemplate` "{n} results"

### 4.2 Empty State (grid)
- `emoji` 🔍
- `title` "No matches"
- `body` "Try loosening a filter"
- `resetLabel` "Reset filters"

### 4.3 Filter Sheet (`FilterSheet.tsx`)
- `sheetTitle` "Filters"
- Section headers: Brand, Price range, Color, Storage, Availability
- Availability copy: `inStockTitle`, `inStockSub`
- `resetLabel`, `showResultsTemplate` "Show {n} results"
- `colorOptions[]` — display name + hex swatch (currently hardcoded palette of 6)
- `storageOptions[]` — currently 128GB / 256GB / 512GB / 1TB / 2TB

### 4.4 Header (`Header.tsx`)
- `searchAriaLabel`, `cartAriaTemplate` "Cart, {n} items"
- Search overlay `placeholder`

### 4.5 Footer (`Footer.tsx`)
- `ordersTodayTemplate` "{n} orders shipping today"
- `paymentMethods[]` (KNET, Visa, Apple Pay, Tabby)
- `fulfillmentCopy` "Fulfilled by 4Sale · Guaranteed authentic"
- Nav link groups (labels + hrefs)

### 4.6 Marquee (`Marquee.tsx`)
- `messages[]` — rotating strings (currently none; add slot)

### 4.7 Search Data Lists
- `searchSuggestions[]` — Promoted queries
- `recentSearches[]` — Per-user, not editable in admin

---

## 5. Referential Integrity Rules

Enforced at save time:
- Product.familyId, .shopId, .category, .brand must resolve
- Family.productIds ⊆ existing Products; Family.brand must resolve
- Shop.categories ⊆ Categories; Shop.productIds ⊆ Products
- Brand.slug is the URL key; renaming requires a redirect map
- Deleting a Product blocks if in an active Cart/Order; otherwise cascades out of Family.productIds and Shop.productIds
- Rich Block ordering is authoritative — no gaps allowed

---

## 6. Publishing Model

- All entities support **draft / published / scheduled**
- Preview URL for drafts (admin token in query)
- Promo Slots respect `startsAt` / `endsAt` (server evaluates on request)
- Image uploads: original + auto-generated 1x/2x/3x, WebP + JPEG; hero images require 16:9 and 4:5 crops

---

## 7. Not Yet Modeled (roadmap)

- **Orders** (Account page currently uses mock data)
- **Reviews** (rating/reviewCount are static numbers)
- **Users / Addresses / Payment methods** (Account settings)
- **Redirects** (slug renames, discontinued products)
- **A/B experiment flags** for Promo Slots
- **Localization** — Arabic RTL variants for every string listed above
