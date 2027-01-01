/* ============================================================================
   AFFILIATE LINK POLICY (revenue rule — updated 2026-10-10)
   ----------------------------------------------------------------------------
   RULE: Every deal's `affiliateLink` MUST be a tracked affiliate link whenever
   an affiliate program exists for that merchant. A plain merchant URL is only
   allowed as a fallback when no program exists — never as the first choice.

   Adding a new deal? Checklist:
     1. Check if the merchant (or a gift-card/marketplace carrying the offer)
        is in one of the programs below. If yes → use your affiliate link.
     2. Amazon sells it? → use your Amazon Associates link (amzn.to).
     3. No program at all? → direct URL is fine, but leave a
        `// TODO(affiliate):` note so it can be upgraded later.
     4. Freebies / promo codes with no purchase → no commission possible;
        they earn via AdSense only. Keep them as traffic bait, not revenue.

   IMPACT (site already verified — apply inside impact.com dashboard):
     Food delivery ....: Grubhub, DoorDash, Uber Eats
     Movies ...........: Fandango, Atom Tickets
     Gift cards .......: GiftCardMall, Raise, CardCash (or via Amazon)
     Travel ...........: Booking.com, Expedia, Viator, Klook
     General retail ...: Amazon Associates (separate signup), Walmart, Target
   ============================================================================ */
const deals = [
    {
  title: "Today's Sudoku — Daily Puzzle",
  category: "Freebies",
  benefit: "Free",
  pinned: true,
  description: "One fresh Sudoku every morning \u2014 gone by tomorrow. Hit Play Now to play, download, or print today's puzzle before it disappears.",
  posted: "Dec 30, 2026",
  postingDate: "2026-12-30",
  image: "images/sudoku_2026-12-30_puzzle.svg",
  playUrl: "sudoku.html",
  emoji: "🧩",
  code: "NO CODE NEEDED",
  affiliateLink: "#affiliate-link-placeholder"
},
{
  title: "Peet's Coffee \u2014 3 Orders, 1 FREE Drink (Peet's Challenge)",
  category: "Food",
  benefit: "FREE DRINK",
  description: "Order or check in on the Peet's app on 3 days in January and get a FREE medium drink of your choice.<br><br>January 1\u201331, 2027. Peetnik Rewards members, app order or check-in required. Participating locations; check the app for your challenge progress and reward details.",
  expires: "January 31, 2027",
  expiryDate: "2027-01-31",
  posted: "Jan 01, 2027",
  postingDate: "2027-01-01",
  image: "images/peets-challenge-jan2027.svg",
  emoji: "\u2615",
  code: "No code needed",
  affiliateLink: "https://www.peets.com/"
},
{
  title: "Peet's Coffee \u2014 FREE Small Drip Coffee or Hot Brewed Tea (Dec 24)",
  category: "Food",
  benefit: "FREE COFFEE",
  description: "Stop in on December 24 for a FREE small drip coffee or hot brewed tea. No purchase necessary.<br><br>December 24, 2026 \u2014 one day only, in store only (not available in the app). One per person, beverage modifiers excluded, participating Peet's retail locations only; excludes airports, supermarkets, licensed locations and online purchases.",
  expires: "December 24, 2026",
  expiryDate: "2026-12-24",
  posted: "Dec 24, 2026",
  postingDate: "2026-12-24",
  image: "images/peets-free-coffee-dec24.svg",
  emoji: "\u2615",
  code: "No code needed",
  affiliateLink: "https://www.peets.com/"
},
{
  title: "The Coffee Bean & Tea Leaf \u2014 Buy Dec 24, Get a FREE Regular-Size Drink Dec 26\u201331",
  category: "Food",
  benefit: "FREE DRINK",
  description: "12 Days of Gifts: make a purchase on December 24 as a The Coffee Bean Rewards member and earn a FREE regular-size drink to redeem December 26-31.<br><br>Purchase required on December 24, 2026. Rewards members only, participating locations, while supplies last. New to the app? Tap below to sign up and get a free drink after your first visit.",
  expires: "December 31, 2026",
  expiryDate: "2026-12-31",
  posted: "Dec 22, 2026",
  postingDate: "2026-12-22",
  image: "images/coffee-bean-free-drink-dec24.svg",
  emoji: "\u2615",
  code: "No code needed",
  affiliateLink: "https://coffeebeanrewards.com/refer/MiaoLee3370"
},
{
  title: "Starbucks \u2014 Buy $50 in Gift Cards, Get a FREE Drink",
  category: "Gift Cards",
  benefit: "FREE DRINK",
  description: "Buy $50 or more in physical Starbucks Gift Cards in a single in-store transaction on December 12 and get one FREE handcrafted drink (up to $10 value).<br><br>December 12, 2026 \u2014 one day only. In store only, participating stores, while supplies last. Free drink must be redeemed at the time of purchase.",
  expires: "December 12, 2026",
  expiryDate: "2026-12-12",
  posted: "Dec 11, 2026",
  postingDate: "2026-12-11",
  image: "images/starbucks-gift-card-free-drink.svg",
  emoji: "\u2615",
  code: "No code needed",
  affiliateLink: "https://www.starbucks.com/"
},
{
  title: "12 Days of Sweet Deals — Paris Baguette",
  category: "Food",
  benefit: "FREE PASTRY & MORE",
  description: "Paris Baguette's PB Rewards members unlock a new offer every day, Dec 9–20:<br>Dec 9 FREE pastry with any purchase (National Pastry Day)<br>Dec 10 $5 medium coffee + pastry combo<br>Dec 11 $3 off salad, sandwich or wrap<br>Dec 12 $5 off $20+<br>Dec 13 $3 medium latte or hot chocolate<br>Dec 14 Buy one pastry, get one FREE (limit 1)<br>Dec 15 $5 cake slice or tart<br>Dec 16 FREE medium coffee with purchase<br>Dec 17 FREE pastry with beverage purchase<br>Dec 18 $3 medium latte or mocha<br>Dec 19 10% off<br>Dec 20 FREE chocolate bar with $20+ purchase<br><br>Redeem in the PB Rewards app; participating locations only.",
  expires: "December 9–20, 2026",
  expiryDate: "2026-12-20",
  posted: "Dec 07, 2026",
  postingDate: "2026-12-07",
  image: "images/paris-baguette-12-days-sweet-deals.jpg",
  emoji: "🎄",
  code: "No code needed",
  // TODO(affiliate): no Paris Baguette program in our stack; direct URL fallback.
  affiliateLink: "https://www.parisbaguette.com/rewards"
},
{
  title: "12 Days of Everything — Einstein Bros. Bagels",
  category: "Food",
  benefit: "FREE BAGEL & MORE",
  description: "Einstein Bros. Rewards members unlock a new offer every day, Dec 1–12:<br>Dec 1 FREE Bagel & Shmear<br>Dec 2 & 11 $10 Brunch for Two<br>Dec 3 & 9 $7 Half Dozen<br>Dec 4 & 8 $1 bottled Coca-Cola with purchase<br>Dec 5 FREE cold foam upgrade with iced beverage purchase<br>Dec 6 FREE Sweet Treat with purchase<br>Dec 7 & 12 $5 Classic Egg Sandwich<br>Dec 10 $11 Baker's Dozen & Shmear<br><br>Plus two new $5.99 Everything Egg Sandwiches (Swalty & Spicy) through Jan 12. Redeem in the app; participating locations only.",
  expires: "December 1–12, 2026",
  expiryDate: "2026-12-12",
  posted: "Dec 01, 2026",
  postingDate: "2026-12-01",
  image: "images/media-generation-einstein-12-days-of-everything-0-be6e9790-040a-4e73-b812-a8483d0dce48.jpg",
  emoji: "🥯",
  code: "No code needed",
  // TODO(affiliate): no Einstein Bros. program in our stack; direct URL fallback.
  affiliateLink: "https://www.einsteinbros.com/"
},
{
  title: "FREE Dunkin' Coffee ☕",
  category: "Food",
  benefit: "FREE",
  description: "1 MILLION FREE Coffees! Dunkin' Rewards members can enter code SHARETHEJOY in the Dunkin' app on Nov 30 to unlock a FREE hot or iced coffee (small, medium or large). Redeem Dec 1, while supplies last. Excludes Cold Brew, Nitro Cold Brew and XL hot coffee.",
  expires: "Redeem Dec 1, 2026",
  expiryDate: "2026-12-01",
  posted: "Nov 30, 2026",
  postingDate: "2026-11-30",
  image: "images/Dunkin’ Free Coffee Promo.png",
  emoji: "☕",
  code: "SHARETHEJOY",
  affiliateLink: "https://www.dunkindonuts.com/en/dunkinrewards"
},
{
  title: "Chipotle Back Home BOGO: Buy One Entrée, Get One FREE",
  category: "Food",
  benefit: "1 FREE Entrée",
  description: "Celebrate Thanksgiving week with a BUY ONE, GET ONE FREE entrée at Chipotle! Wednesday, November 25, 2026, 5–9 PM local time. Chipotle Rewards members only, in-restaurant purchases only, at participating U.S. locations.",
  expires: "November 25, 2026 (5–9 PM)",
  expiryDate: "2026-11-25",
  posted: "Nov 23, 2026",
  postingDate: "2026-11-23",
  image: "images/Chipotle BOGO Burrito Celebration.png",
  emoji: "🌯",
  code: "No code needed",
  affiliateLink: "https://www.chipotle.com"
},
    {
  title: "FREE Movie Ticket \u2014 November 1963",
  category: "Movie",
  benefit: "Free",
  description: "Want to watch November 1963 for FREE? Use promo code 1963FREE at Fandango to get up to $40 off per ticket (up to $120 off per order, max 3 tickets). Valid Nov 20 at 12 PM \u2013 Dec 4 at 11:59 PM PT. U.S. only, 18+. Free Fandango account required. One use per person. No new membership required. While supplies last.",
  expires: "December 4, 2026",
  expiryDate: "2026-12-04",
  posted: "Nov 20, 2026",
  postingDate: "2026-11-20",
  image: "images/Free Movie Ticket Code Poster.png",
  emoji: "🎬",
  code: "1963FREE",
  affiliateLink: "https://www.fandangomovietickets.com/november1963/"
},


{
  title: "Hershey's Milk Chocolate Bar \u2014 5\u00a2 (One Day Only)",
  category: "Food",
  benefit: "5\u00a2 PER BAR",
  description: "Classic Hershey's Milk Chocolate Bars for just $0.05 each \u2014 Wednesday, November 25, 2026, one day only. Walmart: 5 bars max per person (order online for pickup, or buy in-store and submit your receipt through Ibotta). Amazon: same-day delivery in eligible areas. Hershey's Chocolate World: 2 bars max per person. Starts 6 AM PT / 9 AM ET, while supplies last.",
  expires: "November 25, 2026",
  expiryDate: "2026-11-25",
  posted: "November 18, 2026",
  postingDate: "2026-11-18",
  image: "images/media-generation-hershey-5c-retro-vibe-0-bf67c44d-9ad4-403b-9b0b-bd36d4671df6.jpg",
  emoji: "\ud83c\udf6b",
  code: "No promo code required",
  // TODO(affiliate): upgrade to a tracked affiliate link when one exists for Hersheyland.
  affiliateLink: "https://www.hersheyland.com/hersheys"
},

{
  title: "Paris Baguette — A Season of Giving",
  category: "Food",
  benefit: "FREE COFFEE • 13¢ PASTRY",
  description: "Paris Baguette's PB Rewards November offers: Nov 11 — free medium hot or iced coffee with any purchase for Veterans Day (no ID required); Nov 13 — a pastry for just $0.13 with any purchase, limit 1 per PB Rewards member; Nov 23 — buy one cake slice, get one FREE for National Cake Day; Nov 30 — free medium hot or iced coffee OR a free pastry with any purchase for Cyber Monday. PB Rewards membership required; participating locations only.",
  expires: "Nov 11, 13, 23 & 30, 2026",
  expiryDate: "2026-11-30",
  posted: "Nov 09, 2026",
  postingDate: "2026-11-09",
  image: "images/A Season of Giving at Paris Baguette.png",
  emoji: "🥐",
  code: "NO CODE NEEDED",
  // TODO(affiliate): no Paris Baguette program in our stack; direct URL fallback.
  affiliateLink: "https://www.parisbaguette.com/"
},

{
  title: "Mint Mobile Black Friday Deal",
  category: "Personal Finance",
  benefit: "$15/MO",
  pinned: true,
  description:
    "Mint Mobile Black Friday offer: Get an Unlimited Plan for just $15/month with upfront payment. Choose 3 months for $45, 6 months for $90, or 12 months for $180. Includes unlimited data, up to 20GB hotspot, and SD video streaming. New customers only. Taxes and fees extra. After 50GB/month, speeds may be reduced in certain locations when the network is busy.",
  expires: "Limited-Time Black Friday Offer",
  expiryDate: "",
  posted: "November 3, 2026",
  postingDate: "2026-11-03",
  image: "images/Mint Mobile Black Friday Deal.png",
  emoji: "📱",
  code: "No promo code required",
  affiliateLink: "https://my.mintmobile.com/refer/_kbpLGr"
},

{
  title: "Potbelly BOGO — National Sandwich Day",
  category: "Food",
  benefit: "BUY 1, GET 1 FREE",
  description: "Buy one BIG or Original sandwich, get one Original FREE. Use promo code BOGO.",
  expires: "November 3, 2026",
  expiryDate: "2026-11-03",
  posted: "Nov 03, 2026",
  postingDate: "2026-11-03",
  image: "images/Today's BOGO Sandwich Celebration.png",
  emoji: "🥪",
  code: "BOGO",
  affiliateLink: "https://www.potbelly.com/"
},  
     {
  title: "Pascucci $99 Starter Kit – Limited-Time Launch Offer!",
  category: "Freebies",
  benefit: "Free",
  description: "Get a Pascucci coffee machine with 120 coffee captures + 20 Free Altura capsules at $99 + Tax",
  posted: "Nov 02, 2026",
  postingDate: "2026-11-02",
  image: "images/Pascucci Starter Kit Altura Offer.png",
  emoji: "☕ ",
  code: "ALTURA-NOW",
  affiliateLink: "https://pascuccicoffee.com/products/starter-kit"
},  
    {
  title: "Get 1 Month of Free FSD (Supervised) — Tesla",
  category: "Freebies",
  benefit: "Free",
  pinned: true,
  description: "Want to try Tesla Full Self-Driving (Supervised) for FREE? Through Tesla's referral program, eligible Tesla owners get 1 month of FSD (Supervised) at no cost. You must own a registered Tesla with compatible hardware and not have subscribed to FSD or redeemed an FSD trial in the past 12 months. US only. Referral link disclosure: Daily Wisdom may receive Tesla referral credits if you sign up using this link and subscribe during the trial.",
  posted: "Nov 01, 2026",
  postingDate: "2026-11-01",
  image: "images/Tesla FSD Referral Offer c.separator.png",
  emoji: "🚗",
  code: "Referral Link",
  affiliateLink: "https://www.tesla.com/get-app/referral?code=jaegyoung965681"
},
    {
  title: "$2 OFF Any Purchase — Paris Baguette",
  category: "Food",
  benefit: "$2 OFF",
  description: "A little thank-you from Paris Baguette! PB Rewards members can enjoy $2 OFF any purchase for one day only — Monday, November 2, 2026. A good excuse to grab your favorite pastry and coffee!",
  expires: "November 2, 2026",
  expiryDate: "2026-11-02",
  posted: "Nov 01, 2026",
  postingDate: "2026-11-01",
  image: "images/Paris Baguette $2 Off Promotion.png",
  emoji: "🥐",
  code: "PB Rewards",
  // TODO(affiliate): no Paris Baguette program in our stack; direct URL fallback.
  affiliateLink: "https://www.parisbaguette.com/rewards"
},
    {
  title: "FREE Pastry — Paris Baguette (Halloween)",
  category: "Food",
  benefit: "Free",
  description: "Halloween treat alert! Paris Baguette Rewards members can get a FREE pastry, cookie, brownie, or donut with any beverage purchase. Choose a free pastry, cookie, brownie, or donut. Saturday, October 31, 2026 only. One offer per rewards member. Exclusions apply. Cannot be combined with other offers, rewards, or discounts. Bottled, canned, and alcoholic beverages excluded. Free item must be of equal or lesser value.",
  expires: "October 31, 2026",
  expiryDate: "2026-10-31",
  posted: "Oct 30, 2026",
  postingDate: "2026-10-30",
  image: "images/Paris Baguette Halloween Pastry Deal.png",
  emoji: "🥐",
  code: "PB Rewards",
  // TODO(affiliate): no Paris Baguette program in our stack; direct URL fallback.
  affiliateLink: "https://www.parisbaguette.com/rewards"
},
    {
  title: "FREE Movie Ticket — Paper Tiger",
  category: "Movie",
  benefit: "Free",
  description: "Want to catch a movie for FREE? Atom Tickets is offering 1 FREE movie ticket to see Paper Tiger with promo code ATOMTIGER. No special membership required. Valid at participating U.S. theaters. Select Paper Tiger on Atom Tickets, add at least one ticket to your basket, and enter promo code ATOMTIGER at checkout. One-time use per customer. Must cancel tickets before showtime if you can't attend. Limited quantities available, while supplies last.",
  expires: "November 9, 2026",
  // Removed from Atom promotions page 2026-11-01 (while supplies last ended) — marked expired.
  expiryDate: "2026-10-31",
  posted: "Oct 30, 2026",
  postingDate: "2026-10-30",
  image: "images/Free Movie Ticket Deal Poster (1).png",
  emoji: "🎬",
  code: "ATOMTIGER",
  // TODO(affiliate): direct Atom URL fallback; upgrade to tracked link if an Atom program link is issued.
  affiliateLink: "https://www.atomtickets.com"
},
    {
  title: "Yogurtland BOGO FREE — Fan Appreciation Day",
  category: "Food",
  benefit: "BOGO",
  description: "Celebrate Fan Appreciation Day with a sweet deal! Buy 1 frozen yogurt, get 1 FREE of equal or lesser value. Real Rewards members earn 2X points. Wednesday, October 28, 2026 only. In-store only at participating locations. No coupon needed. Limit one offer per transaction. Cannot be combined with other offers. While supplies last.",
  expires: "October 28, 2026",
  expiryDate: "2026-10-28",
  posted: "Oct 28, 2026",
  postingDate: "2026-10-28",
  image: "images/Yogurtland Fan Appreciation Day Ad.png",
  emoji: "🍦",
  code: "No coupon needed",
  affiliateLink: "https://www.yogurtland.com"
},
    {
  title: "FREE Double Char Burger at Habit Burger & Grill",
  category: "Food",
  benefit: "Free",
  description: "Limited time! Get a FREE Double Char Burger with a qualifying $8 minimum purchase at Habit Burger & Grill. Gotta Habit\u2122 Meal Deals cannot be included in the order. Check the offer terms before ordering to confirm eligibility.",
  expires: "October 25, 2026",
  expiryDate: "2026-10-25",
  posted: "Oct 21, 2026",
  postingDate: "2026-10-21",
  image: "images/Free Double Char Burger Deal.png",
  emoji: "\uD83C\uDF54",
  code: "APP Offer",
  affiliateLink: "https://order.habitburger.com/my-offers"
}, 
    {
  title: "BOGO Free Pastry \u2014 Paris Baguette (Boss's Day)",
  category: "Food",
  benefit: "BOGO Free",
  description: "Celebrate Boss's Day with a sweet treat! \ud83c\udf89 Buy 1 pastry, get 1 FREE of equal or lesser value. Friday, October 16 only. Purchase required; limit 1 BOGO offer per PB Rewards member. Some items excluded.",
  expires: "October 16, 2026",
  expiryDate: "2026-10-16",
  posted: "Oct 15, 2026",
  postingDate: "2026-10-15",
  image: "images/paris-baguette-boss-day-bogo.jpg",
  emoji: "🥐",
  code: "NO CODE NEEDED",
  // TODO(affiliate): no Paris Baguette program in our stack; direct URL fallback.
  affiliateLink: "https://www.parisbaguette.com/rewards"
}, 
    {
  title: "100% Back in Points on Luggage \u2014 Staples",
  category: "Travel",
  benefit: "100% Back in Points",
  description: "Today only (Tuesday, Oct 13): Staples Easy Rewards members get 100% back in points on all luggage and travel accessories \u2014 up to $150 in points. Valid in-store and online. The offer needs to be activated prior to purchase via your Easy Rewards dashboard. Excludes clearance.",
  expires: "October 13, 2026",
  expiryDate: "2026-10-13",
  posted: "Oct 13, 2026",
  postingDate: "2026-10-13",
  image: "images/Staples Luggage Points Promotion.png",
  emoji: "\U0001F9F3",
  code: "NO CODE NEEDED",
  // TODO(affiliate): no Staples program in our stack; direct URL fallback.
  affiliateLink: "https://www.staples.com/lp/easy-deal-days?ivid=Pg:HDR;Pl:BTMBR;Pt:SLT3;Cmp:Easy_Deal_Days"
}, 
    {
  title: "$10 Off Starbucks Gift Cards ($75+) \u2014 Google Play",
  category: "Gift Cards",
  benefit: "$10 Off",
  description: "Google Play has select eGift cards on sale \u2014 get $10 off Starbucks gift cards of $75 or more. No code needed; the discount applies at checkout. Limited time.",
  posted: "Oct 13, 2026",
  postingDate: "2026-10-13",
  expires: "October 14, 2026",
  expiryDate: "2026-10-14",
  image: "images/Google Play and Starbucks Gift Card Deal.png",
  emoji: "\U0001F381",
  code: "NO CODE NEEDED",
  // TODO(affiliate): Google Play has no affiliate program in our stack; upgrade if one becomes available.
  affiliateLink: "https://play.google.com/store/giftcards?hl=en"
}, 
    {
  title: "FREE Slider at Dave's Hot Chicken \u2014 Dave's Day",
  category: "Food",
  benefit: "Free",
  description: "It\u2019s Dave\u2019s Day! Get a FREE Slider today, Tuesday, October 13, 2026 \u2014 today only. Download the Dave\u2019s app, visit any participating Dave\u2019s Hot Chicken location, and scan the reward in the app to redeem. No purchase necessary.",
  expires: "October 13, 2026",
  expiryDate: "2026-10-13",
  posted: "Oct 13, 2026",
  postingDate: "2026-10-13",
  image: "images/Free Slider_ Dave\u2019s Day Offer.png",
  emoji: "\U0001F357",
  code: "APP Offer",
  affiliateLink: "https://www.daveshotchicken.com/"
}, 
    {
  title: "BOGO Toasted or Favorite Sandwich at Jimmy John's",
  category: "Food",
  benefit: "BOGO",
  description: "JJ Rewards members get Buy 1, Get 1 FREE on regular Toasted or Favorite Sandwiches with code TOASTED when ordering online or in the app. Limit one per user. Excludes Toasted Brisket. Valid October 9 through October 12, 2026 at participating locations.",
  expires: "October 12, 2026",
  expiryDate: "2026-10-12",
  posted: "Oct 12, 2026",
  postingDate: "2026-10-12",
  image: "images/Jimmy Johns BOGO Toasted Sandwich.svg",
  emoji: "🥪",
  code: "TOASTED",
  affiliateLink: "https://www.jimmyjohns.com/"
}, 
    {
  title: "FREE Grilled Chicken Sandwich at Habit Burger",
  category: "Food",
  benefit: "Free",
  description: "MyHabit members can get a FREE Grilled Chicken Sandwich — chargrilled chicken topped with melted cheese, caramelized onions, BBQ sauce, and mayo on a toasted wheat bun — with a qualifying $8 or more purchase at participating Habit Burger & Grill locations. Limit one redemption per member. Valid October 7 through October 13, 2026. Taxes and fees excluded.",
  expires: "October 13, 2026",
  expiryDate: "2026-10-13",
  posted: "Oct 11, 2026",
  postingDate: "2026-10-11",
  image: "images/Habit Burger Free Grilled Chicken Sandwich.svg",
  emoji: "🍔",
  code: "APP Offer",
  affiliateLink: "https://order.habitburger.com/my-offers"
}, 
    {
  title: "California Clean Air Day — Ride Free",
  category: "Freebies",
  benefit: "Free",
  description: "Ride FREE on Wednesday, October 7, 2026 for California Clean Air Day. No ticket needed. Ride as many times as you like that day. Participating ride services include Metrolink, NCTD, LA Metro, OCTA, LADOT, RTA, and others. Check schedules and plan your trip ahead.",
  expires: "October 07, 2026",
  expiryDate: "2026-10-07",
  posted: "Oct 06, 2026",
  postingDate: "2026-10-06",
  image: "images/California Clean Air Day Ride Free.png",
  emoji: "🚆",
  code: "NO CODE NEEDED",
  affiliateLink: "https://metrolinktrains.com/ticketsOverview/discounts/current-promotions/free-rides/free-ride-days/#cleanair"
}, 
    {
  title: "Chipotle Gift Card: Get $10 Amazon Credit",
  category: "Gift Cards",
  benefit: "$10 Amazon credit",
  description: "Buy a Chipotle gift card for more than $50 and enter code CHIPOTLE at checkout to receive a $10 Amazon credit. While supplies last.",
  expires: "October 07, 2026",
  expiryDate: "2026-10-07",
  posted: "Oct 06, 2026",
  postingDate: "2026-10-06",
  image: "images/Amazon x Chipotle Gift Card Deal.png",
  emoji: "🌯",
  code: "CHIPOTLE",
  affiliateLink: "https://link.amazon/B03qyShPt"
}, 
    {
  title: "$20 Off $30+ Grubhub Order",
  category: "Food",
  benefit: "$20 off",
  description: "Amazon Prime Members can get $20 off a $30+ Grubhub order with code DEALS20. Prime Members also get 1 year of Grubhub+ free.",
  expires: "October 05, 2026",
  expiryDate: "2026-10-05",
  posted: "Sep 15, 2026",
  postingDate: "2026-09-15",
  image: "images/ChatGPT Image Sep 15, 2026, 04_31_17 PM.png",
  emoji: "🍔",
  code: "DEALS20",
  affiliateLink: "https://www.amazon.com/prime/offer/grubhub/prime-deal"
}, 
    {
  title: "FREE Runner Movie Ticket",
  category: "Movies",
  benefit: "Free",
  description: "Get a FREE ticket to Runner with promo code ATOMRUNNER. Limit 1 per customer. Showtimes only 9/11–9/13. While supplies last",
  expires: "September 13, 2026",
  expiryDate: "2026-09-13",
  posted: "Sep 11, 2026",
  postingDate: "2026-09-11",
  image: "images/ChatGPT Image Sep 11, 2026, 04_31_39 PM.png",
  emoji: "🎬",
  code: "ATOMRUNNER",
  affiliateLink: "https://www.atomtickets.com/movies/runner/378684"
}, 
    {
  title: "Lucky Strike Family Fest – Free Bowling & $10 Arcade Card",
  category: "Local",
  benefit: "Free",
  description: "FREE bowling + $10 arcade card for kids",
  expires: "November 14, 2026",
  expiryDate: "2026-11-14",
  posted: "Sep 11, 2026",
  postingDate: "2026-09-11",
  image: "images/ChatGPT Image Sep 11, 2026, 03_46_09 PM.png",
  emoji: "✨",
  code: "RSVP Required",
  affiliateLink: "https://www.bowlero.com/family-fest#participating-locations"
}, 
    {
  title: "FREE Harbor Boat Tours – Port of Los Angeles",
  category: "Local",
  benefit: "Free",
  description: "Enjoy a FREE narrated boat tour of the Port of Los Angeles! Tours depart every 30 minutes from 11 AM–2 PM on September 26, 2026. First-come, first-served. Includes a pet-friendly tour at 11:30 AM and a Spanish-language tour at 1 PM.",
  expires: "September 26, 2026",
  expiryDate: "2026-09-26",
  posted: "Sep 10, 2026",
  postingDate: "2026-09-10",
  image: "images/ChatGPT Image Sep 10, 2026, 07_44_17 PM.png",
  emoji: "🎟️",
  code: "No code needed",
  affiliateLink: "https://portoflosangeles.org/community/events/free-harbor-boat-tours"
}, 
    {
  title: "Kroger: Buy $23 Starbucks eGift Card, Get $2 Bonus",
  category: "Gift Cards",
  benefit: "$2 Bonus",
  description: "Purchase a $23 Starbucks eGift Card and get a $2 Bonus. Maximum bonus of $2 per customer.",
  expires: "September 20, 2026",
  expiryDate: "2026-09-20",
  posted: "Sep 10, 2026",
  postingDate: "2026-09-10",
  image: "images/ChatGPT Image Sep 10, 2026, 10_20_07 AM.png",
  emoji: "💰",
  code: "No code needed",
  affiliateLink: "https://giftcards.kroger.com/deal/starbucks-egift-72"
}, 
    {
  title: "FREE BBQ Bacon Char at Habit Burger",
  category: "Food",
  benefit: "Free",
  description: "Habit Burger Rewards Members can get a FREE BBQ Bacon Char when they spend $10 or more. Valid September 9 through September 15, 2026. App offer for Rewards Members only. Taxes and fees excluded.",
  expires: "September 15, 2026",
  expiryDate: "2026-09-15",
  posted: "Sep 9, 2026",
  postingDate: "2026-09-09",
  image: "images/ChatGPT Image Sep 9, 2026, 12_30_56 PM.png",
  emoji: "🍔",
  code: "APP Offer",
  affiliateLink: "https://order.habitburger.com/my-offers"
}, 
    {
  title: "$5 Amazon Prime Video Credit",
  category: "Movie",
  benefit: "$5 Credit",
  description: "Get a $5 Amazon Prime Video promotional credit. The deal ends September 30, 2026, or while supplies last. Promotional credit expires 30 days after the date issued and may only be applied to eligible Prime Video content sold by Amazon.com Services LLC.",
  expires: "September 30, 2026",
  expiryDate: "2026-09-30",
  posted: "Sep 9, 2026",
  postingDate: "2026-09-09",
  image: "images/ChatGPT Image Sep 9, 2026, 12_06_01 PM.png",
  emoji: "🎬",
  code: "No code needed",
  affiliateLink: "https://amzn.to/4ywR9cX"
},  
    {
  title: "The Weight — Up to $15 Off at Fandango",
  category: "Movie",
  benefit: "$15 off",
  description: "Get up to $15 off Fandango movie tickets for The Weight using promo code GOLD. Valid for showtimes from September 17 through September 20, 2026. Convenience fee excluded. While supplies last.",
  expires: "September 9, 2026",
  expiryDate: "2026-09-09",
  posted: "Sep 9, 2026",
  postingDate: "2026-09-09",
  image: "images/ChatGPT Image Sep 9, 2026, 11_29_39 AM.png",
  emoji: "🎬",
  code: "GOLD",
  affiliateLink: "https://www.fandango.com/the-weight-2026-246804/movie-overview?date=2026-09-17"
},  
    {
  title: "FREE 2pc Leg & Thigh Meal at El Pollo Loco",
  category: "Food",
  benefit: "FREE",
  description: "Loco Rewards members can get a FREE 2pc Leg & Thigh Meal with the purchase of an a la carte drink for National Grilled Chicken Day.",
  expires: "September 9, 2026",
  expiryDate: "2026-09-09",
  posted: "Sep 9, 2026",
  postingDate: "2026-09-09",
  image: "images/ChatGPT Image Sep 9, 2026, 11_07_22 AM.png",
  emoji: "🍗",
  code: "APP offer",
  affiliateLink: "https://www.elpolloloco.com/offers"
},    
    {
  title: "FREE Medium Pumpkin Spice Signature Latte",
  category: "Food",
  benefit: "FREE",
  description: "Dunkin' Rewards members can get a FREE Medium Pumpkin Spice Signature Latte with purchase today only, September 8, from 2 PM to 6 PM. Offer available through the Dunkin' App.",
  expires: "September 8, 2026",
  expiryDate: "2026-09-08",
  posted: "Sep 8, 2026",
  postingDate: "2026-09-08",
  image: "images/ChatGPT Image Sep 8, 2026, 01_46_08 PM.png",
  emoji: "🎃",
  code: "APP offer",
  affiliateLink: "https://www.dunkindonuts.com/"
},
    {
  title: "State Farm One-Time Dividend",
  category: "Personal Finance",
  benefit: "Dividend",
  description: "Had an eligible State Farm auto insurance policy in force at any time during 2025? You may qualify for a one-time dividend payment.",
  expires: "",
  expiryDate: "2026-12-31",
  posted: "Sep 6, 2026",
  postingDate: "2026-09-06",
  image: "images/ChatGPT Image Sep 6, 2026, 06_04_10 PM.png",
  emoji: "💰",
  code: "No code needed",
  affiliateLink: "https://sfdividend.com"
},
    {
  title: "Cinemark: Bring Your Own Bucket — $5 Popcorn",
  category: "Food",
  benefit: "$5 POPCORN",
  description: "For one day only, bring any clean container to a participating Cinemark and they'll fill it with up to 400 oz of popcorn (about two XL popcorns) for $5. Limit one fill per guest.",
  expires: "September 6, 2026",
  expiryDate: "2026-09-06",
  posted: "Sep 4, 2026",
  postingDate: "2026-09-04",
  image: "images/cinemark_byob_sept6_ig_post_v2.png",
  emoji: "🍿",
  code: "No code needed",
  affiliateLink: "https://www.cinemark.com/popcornday"
},
   {
  title: "Nekter Juice Bar: $5 Off $20",
  category: "Food",
  benefit: "$5 OFF",
  description: "Reward members can get $5 off a $20 purchase at participating Nekter Juice Bar locations.",
  expires: "September 7, 2026",
  expiryDate: "2026-09-07",
  posted: "Sep 4, 2026",
  postingDate: "2026-09-04",
  image: "images/ChatGPT Image Sep 4, 2026, 08_29_46 AM.png",
  emoji: "🥤",
  code: "No code needed",
  affiliateLink: "https://www.nekterjuicebar.com/pages/rewards-program-1"
},
   
   {
  title: "DoorDash $100 Gift Card for $85",
  category: "Gift Cards",
  benefit: "15% OFF",
  description: "$100 DoorDash Gift Card available for just $85 at Best Buy. Use it for restaurants, groceries, convenience and more.",
  expires: "Limited Time",
  expiryDate: "2026-09-01",
  posted: "Aug 31, 2026",
  postingDate: "2026-08-31",
  image: "images/ChatGPT Image Aug 31, 2026, 01_27_17 PM.png",
  emoji: "🍔",
  code: "No code needed",
  affiliateLink: "https://www.bestbuy.com/site/entertainment-gift-cards/all-entertainment-gift-cards/pcmcat1514906902468.c?id=pcmcat1514906902468"
},
   
   {
  title: "Orange International Street Fair: Admission FREE",
  category: "Local",
  benefit: "LA/OC",
  description: "Enjoy three days of international food, live music, cultural performances, arts, crafts and family fun at Plaza Park in Old Towne Orange. September 4–6, 2026. Admission is free.",
  expires: "September 6, 2026",
  expiryDate: "2026-09-06",
  posted: "Aug 30, 2026",
  postingDate: "2026-08-30",
  image: "images/ChatGPT Image Aug 30, 2026, 08_35_13 PM.png",
  emoji: "🍊",
  code: "No code needed",
  affiliateLink: "https://www.optevents.org/orangeinternationalstreetfair"
},
   
   {
  title: "Yogurtland: Buy One, Get One FREE!",
  category: "Food",
  benefit: "BOGO",
  description: "Grab a friend and enjoy a sweet deal at Yogurtland! Buy one yogurt or ice cream and get one of equal or lesser value FREE. In-store only at participating locations.",
  expires: "August 31, 2026",
  expiryDate: "2026-08-31",
  posted: "Aug 30, 2026",
  postingDate: "2026-08-30",
  image: "images/ChatGPT Image Aug 30, 2026, 08_16_52 PM.png",
  emoji: "🍦",
  code: "In-Store Only",
  affiliateLink: "https://www.yogurtland.com"
},
   
   {
  title: "FREE Espresso Certificate",
  category: "Food",
  benefit: "FREE",
  description: "Use promo code EASYCHOICE on August 25 to receive a Free Espresso Certificate at Dunkin.",
  expires: "August 25, 2026",
  expiryDate: "2026-08-25",
  posted: "Aug 25, 2026",
  postingDate: "2026-08-25",
  image: "images/ChatGPT Image Aug 25, 2026, 09_04_24 AM.png",
  emoji: "☕",
  code: "EASYCHOICE",
  affiliateLink: "https://www.dunkindonuts.com/"
},
   
   {
  title: "Buy 2 Chipotle Entrées, Get 1 Free",
  category: "Food",
  benefit: "1 FREE Entrée",
  description: "Enjoy 1 free entrée when you buy 2 entrées after 3 PM on digital orders with promo code SUNDAYS.",
  expires: "Valid Aug 23, Aug 30 & Sep 6, 2026",
  expiryDate: "2026-09-06",
  posted: "Aug 23, 2026",
  postingDate: "2026-08-23",
  image: "images/ChatGPT Image Aug 23, 2026, 02_57_50 PM.png",
  emoji: "🌯",
  code: "SUNDAYS",
  affiliateLink: "https://www.chipotle.com"
},
   
   {
  title: "Buy $50+ Panda Express Gift Cards, Get $10 Bonus Card",
  category: "Gift Cards",
  benefit: "$10 Bonus Card",
  description: "Buy $50 or more in Panda Express gift cards online and receive a $10 bonus card.",
  expires: "Ends September 7, 2026",
  expiryDate: "2026-09-07",
  posted: "Aug 17, 2026",
  postingDate: "2026-08-17",
  image: "images/ChatGPT Image Aug 17, 2026, 09_49_38 PM.png",
  emoji: "🐼",
  code: "No Code Needed",
  affiliateLink: "https://www.pandaexpress.com/promo/gc-b2s2026?utm_source=email&utm_medium=email&utm_campaign=EM1-Full-Test_1&utm_content=primary_btsgc2026"
},
   
   {
  title: "$50 Starbucks eGift Card for $45",
  category: "Gift Cards",
  benefit: "$5 OFF",
  description: "Get a $50 Starbucks eGift Card for just $45 through Kroger Gift Cards. Limited quantity available.",
  expires: "Aug 18, 2026",
  expiryDate: "2026-08-18",
  posted: "Aug 13, 2026",
  postingDate: "2026-08-13",
  image: "images/ChatGPT Image Aug 13, 2026, 12_47_49 PM.png",
  emoji: "☕",
  code: "No Code Needed",
  affiliateLink: "https://giftcards.kroger.com/deal/starbucks-egift-70"
},
   
   {
  title: "Chimac Festival 2026 – Korean Culture Festival",
  category: "Local",
  benefit: "$15+",
  description: "Orange County's all-ages Korean culture festival featuring food booths, K-beauty, community activities, and EDM at night.",
  expires: "August 14–16, 2026",
  expiryDate: "2026-08-16",
  posted: "Aug 12, 2026",
  postingDate: "2026-08-12",
  image: "images/ChatGPT Image Aug 12, 2026, 04_16_51 PM.png",
  emoji: "🎉",
  code: "Tickets $15–$250",
  affiliateLink: "https://www.chimac-fest.com/"
},
   {
  title: "$7 2-Entrée Plate at Panda Express in LA/OC/NV After a Dodgers Home Win",
  category: "Food",
  benefit: "$7",
  description: "Panda Rewards members can get a 2-Entrée Plate for $7 the day after an LA Dodgers home-game win with code DODGERSWIN. Participating LA/OC/NV locations only",
  expires: "Ends August 12, 2026",
  expiryDate: "2026-08-12",
  posted: "Aug 12, 2026",
  postingDate: "2026-08-12",
  image: "images/ChatGPT Image Aug 12, 2026, 11_42_58 AM.png",
  emoji: "🥡",
  code: "DODGERSWIN",
  affiliateLink: "https://www.pandaexpress.com/promo/dodgerswin"
},
   {
  title: "FREE Double Char with $10+ Purchase",
  category: "Food",
  benefit: "FREE",
  description: "MyHabit members can get a FREE Double Char with a qualifying $10+ purchase at participating Habit Burger & Grill locations.",
  expires: "Ends August 18, 2026",
  expiryDate: "2026-08-18",
  posted: "Aug 12, 2026",
  postingDate: "2026-08-12",
  image: "images/ChatGPT Image Aug 12, 2026, 11_26_36 AM.png",
  emoji: "🍔",
  code: "MyHabit Members Only",
  affiliateLink: "https://www.habitburger.com/"
},
  {
  title: "$10 OFF $15+ Grubhub Order",
  category: "Food",
  benefit: "$10 OFF",
  description: "Eligible lapsed Grubhub customers can get $10 off a $15+ delivery order with promo code MISSINGYOU10.",
  expires: "Ends September 30, 2026",
  expiryDate: "2026-09-30",
  posted: "Aug 10, 2026",
  postingDate: "2026-08-10",
  image: "images/ChatGPT Image Aug 10, 2026, 04_13_54 PM.png",
  emoji: "🍽️",
  code: "MISSINGYOU10",
  affiliateLink: "https://www.grubhub.com/"
},
  {
  title: "FREE Dunkin’ Refresher 🧡",
  category: "Food",
  benefit: "FREE",
  description: "1 MILLION FREE Refreshers! Dunkin’ Rewards members can enter code FRSHDROP2 in the Dunkin’ app to unlock a FREE Medium Refresher. Available while supplies last!.",
  expires: "Ends August 10, 2026",
  expiryDate: "2026-08-10",
  posted: "Aug 10, 2026",
  postingDate: "2026-08-10",
  image: "images/ChatGPT Image Aug 10, 2026, 10_37_39 AM.png",
  emoji: "🥤",
  code: "FRSHDROP2",
  affiliateLink: "https://www.dunkindonuts.com/en/dunkinrewards"
},
  
  {
  title: "Buy 1 Ticket, Get 1 FREE – The Magic Faraway Tree",
  category: "Movies",
  benefit: "BOGO FREE",
  description: "Buy one ticket to The Magic Faraway Tree and get a second ticket free for opening weekend showtimes, August 21–23.",
  expires: "Ends August 23, 2026",
  expiryDate: "2026-08-23",
  posted: "Aug 9, 2026",
  postingDate: "2026-08-09",
  image: "images/ChatGPT Image Aug 9, 2026, 02_53_28 PM.png",
  emoji: "🎬",
  code: "MAGICTREE",
  affiliateLink: "https://www.fandango.com/the-magic-faraway-tree-2026-245875/movie-overview"
},
  
  {
  title: "FREE NIMRODS Movie Tickets",
  category: "Movies",
  benefit: "FREE",
  description: "Get up to 2 FREE tickets to NIMRODS from Atom Tickets with promo code NIMRODSATOM. While supplies last.",
  expires: "Ends August 23, 2026",
  expiryDate: "2026-08-23",
  posted: "Aug 7, 2026",
  postingDate: "2026-08-07",
  image: "images/ChatGPT Image Aug 7, 2026, 11_43_16 AM.png",
  emoji: "🎬",
  code: "NIMRODSATOM",
  affiliateLink: "https://www.atomtickets.com/movies/nimrods/386514"
},
  
  {
  title: "Buy One Bowl, Get the 2nd 50% OFF",
  category: "Food",
  benefit: "50% OFF",
  description: "Nékter members can buy one bowl and get the second bowl 50% off. Check the Nékter app for the redeemable coupon.",
  expires: "Ends August 9, 2026",
  expiryDate: "2026-08-09",
  posted: "Aug 7, 2026",
  postingDate: "2026-08-07",
  image: "images/ChatGPT Image Aug 7, 2026, 10_56_10 AM.png",
  emoji: "🥣",
  code: "Member Exclusive — Check App",
  affiliateLink: "https://www.nekterjuicebar.com/pages/rewards-program-1"
},
  {
  title: "Buy a $25 Gift Card, Get 2 Pretzels",
  category: "Food",
  benefit: "2 FREE Pretzels",
  description: "Buy a $25 Auntie Anne's gift card online and receive 2 Original Pretzels",
  expires: "Ends August 31, 2026",
  expiryDate: "2026-08-31",
  posted: "Aug 6, 2026",
  postingDate: "2026-08-06",
  image: "images/ChatGPT Image Aug 6, 2026, 09_20_25 PM.png",
  emoji: "🥨",
  code: "Online Only",
  affiliateLink: "https://www.auntieannes.com/gift-cards"
},
  
  {
  title: "Tongva Twilight: Sounds & Cinema",
  category: "Local",
  benefit: "FREE",
  description: "Enjoy free live music and outdoor movies every Saturday evening at Tongva Park in Santa Monica.",
  expires: "Ends September 12",
  expiryDate: "2026-09-12",
  posted: "Aug 6, 2026",
  postingDate: "2026-08-06",
  image: "images/ChatGPT Image Aug 6, 2026, 08_54_53 PM.png",
  emoji: "🎬",
  code: "Free Admission",
  affiliateLink: "https://www.santamonica.gov/events?eventType=4998w6ff4ne8y045zt7chg4kxg"
},
  
  {
  title: "FREE Panty",
  category: "Freebies",
  benefit: "FREE",
  description: "Get one FREE panty at participating Victoria's Secret stores for National Underwear Day. No purchase required.",
  expires: "Ends August 5, 2026",
  expiryDate: "2026-08-05",
  posted: "Aug 5, 2026",
  postingDate: "2026-08-05",
  image: "images/ChatGPT Image Aug 5, 2026, 10_53_36 AM.png",
  emoji: "🩲",
  code: "In-Store Only",
  affiliateLink: "https://www.victoriassecret.com/us/"
},
  
  {
  title: "NOMAD V Contemporary Art Pop-Up",
  category: "Local",
  benefit: "FREE",
  description: "Explore contemporary artwork from more than 140 Southern California artists at NOMAD V in Torrance.",
  expires: "Ends August 9, 2026",
  expiryDate: "2026-08-09",
  posted: "Aug 4, 2026",
  postingDate: "2026-08-04",
  image: "images/ChatGPT Image Aug 4, 2026, 10_31_39 PM.png",
  emoji: "🎨",
  code: "Free Admission",
  affiliateLink: "https://www.torranceartmuseum.com/nomad-v"
},
  {
    title: "Medium Sea Salt Coffee for just $0.85", 
    category: "Food",
    benefit: "$0.85",
    description: "85°C Bakery Cafe App members can enjoy a Medium Sea Salt Coffee for just $0.85 all month long.",
    expires: "Ends Auguest 31, 2026",
    expiryDate: "2026-08-31",
    posted: "Aug 4, 2026",
    postingDate: "2026-08-04",
    image: "images/ChatGPT Image Aug 4, 2026, 04_54_50 PM.png",
    emoji: "☕",
    code: "85°C App Members only",
    affiliateLink: "https://www.85cbakerycafe.com/85app/"
  },
  {
    title: "FREE Habit Double Char with $15+ Order ", 
    category: "Food",
    benefit: "FREE",
    description: "CharClub members get a free Double Char or Double Char with cheese with a qualifying $15 minimum purchase.",
    expires: "Valid for 7 days after coupon issued",
    expiryDate: "2026-08-11",
    posted: "Aug 4, 2026",
    postingDate: "2026-08-04",
    image: "images/ChatGPT Image Aug 4, 2026, 03_41_00 PM.png",
    emoji: "🍔",
    code: "CharClub Members Only",
    affiliateLink: "https://order.habitburger.com/my-offers?lid=zss2v964mh5a/"
  },
  {
    title: "Corner Bakery Cafe – Aug 2026 Coupon ", 
    category: "Food",
    benefit: "$7.99",
    description: "Choose Two for $7.99 at participating Corner Bakery Cafe in CA during August 2026",
    expires: "Ends Auguest 31, 2026",
    expiryDate: "2026-08-31",
    posted: "Aug 2, 2026",
    postingDate: "2026-08-02",
    image: "images/2026-CB-CHOOSE-TWO-DINNER-AD-7.99-Cali-Cafes-aug-1051x2048.jpg",
    emoji: "🥪",
    code: "1530",
    affiliateLink: "https://cornerbakerycafe.com/p/202607312280/"
  },
  {
    title: "FREE Chicken Shack", 
    category: "Food",
    benefit: "FREE",
    description: "Get a FREE Chicken Shack with a $10 minimum purchase every Sunday.",
    expires: "Ends December 27, 2026",
    expiryDate: "2026-12-27",
    posted: "Aug 2, 2026",
    postingDate: "2026-08-02",
    image: "images/ChatGPT Image Aug 2, 2026, 07_31_34 PM.png",
    emoji: "🐔",
    code: "CHICKENSUNDAY",
    affiliateLink: "https://shakeshack.com/national-regional-offers#/"
  },
  {
    title: "FREE 2 Tickets for Elijah Peel", 
    category: "Movies",
    benefit: "FREE",
    description: "Watch Elijah Peel with up to 2 complimentary movie tickets through Fandango while supplies last.",
    expires: "Ends Aug 31, 2026 or While Supplies Last",
    expiryDate: "2026-08-06",
    posted: "Aug 2, 2026",
    postingDate: "2026-08-02",
    image: "images/Aug 2, 2026, 11_37_41 AM.png",
    emoji: "🎬",
    code: "ELIJAHFREE",
    affiliateLink: "https://www.fandango.com/elijah-peel-2026-246405/movie-overview"
  },
  {
    title: "FREE Chips & Guac", 
    category: "Food",
    benefit: "FREE",
    description: "Get FREE Chips & Guac with the purchase of any entrée when you order through the Chipotle website or mobile app.",
    expires: "Ends Aug 1, 2026",
    expiryDate: "2026-08-01",
    posted: "Jul 30, 2026",
    postingDate: "2026-07-30",
    image: "images/ChatGPT Image Jul 30, 2026, 08_18_50 AM.png",
    emoji: "🥑",
    code: "AVO2026",
    affiliateLink: "https://www.chipotle.com/#menu"
  },
  {
    title: "50% Off Menu-Priced Pizzas", 
    category: "Food",
    benefit: "50% OFF",
    description: "50% off all menu-priced pizzas.",
    expires: "Ends Aug 2, 2026",
    expiryDate: "2026-08-02",
    posted: "Jul 28, 2026",
    postingDate: "2026-07-28",
    image: "images/ChatGPT Image Jul 28, 2026, 02_36_31 PM.png",
    emoji: "🍕",
    code: "No code",
    affiliateLink: "https://www.dominos.com/en/deals/9413"
  },
  {
    title: "Half Price Cheesecake",
    category: "Food",
    benefit: "50% OFF",
    description:
      "Celebrate on July 30 with ANY slice of cheesecake for 50% OFF when you dine in at The Cheesecake Factory.",
    expires: "Ends July 30, 2026",
    expiryDate: "2026-07-30",
    posted: "Jul 28, 2026",
    postingDate: "2026-07-28",
    image: "images/ChatGPT Image Jul 28, 2026, 02_26_19 PM.png",
    emoji: "🍰",
    code: "No code",
    affiliateLink: "https://www.thecheesecakefactory.com/whats-new"
  },
  {
    title: "Movie night for less!",
    category: "Gift Cards",
    benefit: "$19.20–$20.80",
    description:
      "Grab the Regal Premiere Movie Package for 2 from Giftory for $19.20–$20.80 (price varies by state).",
    expires: "October 14, 2026",
    expiryDate: "2026-10-14",
    posted: "Jul 25, 2026",
    postingDate: "2026-07-25",
    image: "images/ChatGPT Image Jul 25, 2026, 04_55_24 PM.png",
    emoji: "💳",
    code: "REGALMOVIE20",
    affiliateLink:
      "https://www.giftory.com/products/regal-premiere-movie-tickets-for-two-with-popcorn"
  },
  {
    title: "$5 OFF Movie ticket with Apple Pay",
    category: "Movies",
    benefit: "$5 OFF",
    description:
      "Get $5 OFF movie tickets when you pay with Apple Pay on Fandango every Wednesday through August 19, 2026.",
    expires: "Ends August 19, 2026",
    expiryDate: "2026-08-19",
    posted: "June 24, 2026",
    postingDate: "2026-06-24",
    image: "images/ChatGPT Image Jun 24, 2026, 08_17_35 PM.png",
    emoji: "🎁",
    code: "APPLEPAYWED",
    affiliateLink:
      "https://www.fandangomovietickets.com/applepaywednesday/"
  },
  {
    title: "Free Handcrafted Drink Every Monday",
    category: "Food",
    benefit: "Free",
    description:
      "Get a FREE handcrafted beverage at Capital One Café every Monday!",
    expires: "Ends September 7, 2026",
    expiryDate: "2026-09-07",
    posted: "May 13, 2026",
    postingDate: "2026-05-13",
    image: "images/GEjMF.jpg",
    emoji: "☕",
    code: "QR Code",
    affiliateLink: "https://coffree.capitalone.com/sms/?mc=BP&cid=fzqpufjqcf"
  },

];

const grid = document.getElementById("dealGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const dealCount = document.getElementById("dealCount");
const emptyState = document.getElementById("emptyState");
const yearElement = document.getElementById("year");

function isDealExpired(deal) {
  if (!deal.expiryDate) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiryDateParts = deal.expiryDate.split("-").map(Number);

  const expiry = new Date(
    expiryDateParts[0],
    expiryDateParts[1] - 1,
    expiryDateParts[2],
    23,
    59,
    59,
    999
  );

  return today > expiry;
}

function getDealImage(deal) {
  if (deal.image) {
    return `
      <img
        src="${deal.image}"
        alt="${deal.title}"
        class="deal-photo"
        loading="lazy"
      >
    `;
  }

  return `
    <span class="deal-emoji" aria-hidden="true">
      ${deal.emoji || "✨"}
    </span>
  `;
}

function hasActiveDealLink(deal) {
  return (
    deal.affiliateLink &&
    deal.affiliateLink !== "#affiliate-link-placeholder"
  );
}

function getDealButton(deal) {
  const expired = isDealExpired(deal);

  if (expired) {
    return `
      <button
        type="button"
        class="deal-button placeholder expired-button"
        disabled
      >
        Expired
      </button>
    `;
  }

  if (deal.playUrl) {
    return `
      <a
        href="${deal.playUrl}"
        class="deal-button"
      >
        Play Now
      </a>
    `;
  }

  if (hasActiveDealLink(deal)) {
    return `
      <a
        href="${deal.affiliateLink}"
        class="deal-button"
        target="_blank"
        rel="noopener noreferrer"
      >
        Get This Deal
      </a>
    `;
  }

  return `
    <button
      type="button"
      class="deal-button placeholder"
      disabled
    >
      Link Coming Soon
    </button>
  `;
}

function getDealStatusText(deal) {
  if (isDealExpired(deal)) {
    return "Offer ended";
  }

  if (deal.playUrl) {
    return "Play now";
  }

  if (!hasActiveDealLink(deal)) {
    return "Link coming soon";
  }

  return "View deal";
}

function renderDeals() {
  const search = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;

  const filtered = deals
  .filter(deal => {
    const searchableText = `
      ${deal.title}
      ${deal.category}
      ${deal.benefit || ""}
      ${deal.description}
      ${deal.code}
      ${deal.expires || ""}
    `.toLowerCase();

    const matchesSearch =
      searchableText.includes(search);

    const matchesCategory =
      category === "all" ||
      deal.category === category;

    return matchesSearch && matchesCategory;
  })

  .sort((a, b) => {
    // Pinned deals always stay on top
    if (!!a.pinned !== !!b.pinned) {
      return a.pinned ? -1 : 1;
    }

    const aExpired = isDealExpired(a);
    const bExpired = isDealExpired(b);

    // Active 딜은 위, expired 딜은 아래
    if (aExpired !== bExpired) {
      return aExpired ? 1 : -1;
    }

    // 같은 상태에서는 최신 posting이 위
    const aDate = a.postingDate
      ? new Date(a.postingDate + "T00:00:00")
      : new Date(0);

    const bDate = b.postingDate
      ? new Date(b.postingDate + "T00:00:00")
      : new Date(0);

    return bDate - aDate;
  });

  grid.innerHTML = filtered
    .map(deal => {
      const expired = isDealExpired(deal);

      return `
        <article class="deal-card ${expired ? "expired" : ""}">
          <div class="deal-image">
            ${getDealImage(deal)}

            <span class="badge">
              ${deal.benefit}
            </span>
            ${deal.pinned ? '<span class="pin-badge" title="Pinned to top">📌 Pinned</span>' : ""}

            ${
              expired
                ? `
                  <div
                    class="expired-stamp"
                    aria-label="This offer has expired"
                  >
                    EXPIRED
                  </div>
                `
                : ""
            }
          </div>

          <div class="deal-body">
            <div class="deal-meta">
              <span>${deal.category}</span>
              <span>${deal.posted}</span>
            </div>

            <h3 class="deal-title">
              ${deal.title}
            </h3>

            <p class="deal-description">
              ${deal.description}
            </p>

            ${deal.playUrl ? `
              <div class="countdown-box" aria-label="Countdown to next daily puzzle">
                <span aria-hidden="true">⏳</span>
                <span>Next puzzle in <strong data-countdown>--:--:--</strong></span>
              </div>
            ` : `
            <div class="code-box">
              <code>${deal.code}</code>

              <button
                type="button"
                class="copy-btn"
                data-code="${deal.code}"
                ${expired ? "disabled" : ""}
              >
                ${expired ? "Expired" : "Copy"}
              </button>
            </div>
            `}
          </div>

          <div class="deal-foot">
            <div class="deal-meta deal-meta-bottom">
              <span>
                ${expired ? "Expired" : (deal.expires || "")}
              </span>

              <span>
                ${getDealStatusText(deal)}
              </span>
            </div>

            ${getDealButton(deal)}
          </div>
        </article>
      `;
    })
    .join("");

  dealCount.textContent =
    `${filtered.length} deal${filtered.length === 1 ? "" : "s"}`;

  emptyState.hidden = filtered.length !== 0;
}

searchInput.addEventListener("input", renderDeals);
categoryFilter.addEventListener("change", renderDeals);

document.querySelectorAll(".category-card").forEach(button => {
  button.addEventListener("click", () => {
    categoryFilter.value = button.dataset.category;
    renderDeals();

    document
      .getElementById("latest")
      .scrollIntoView({ behavior: "smooth" });
  });
});

document.addEventListener("click", async event => {
  if (!event.target.matches(".copy-btn")) {
    return;
  }

  if (event.target.disabled) {
    return;
  }

  const code = event.target.dataset.code;

  try {
    await navigator.clipboard.writeText(code);

    const originalText = event.target.textContent;
    event.target.textContent = "Copied";

    setTimeout(() => {
      event.target.textContent = originalText;
    }, 1200);
  } catch {
    alert(`Code: ${code}`);
  }
});

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* ---------- daily puzzle countdown (next midnight PT) ---------- */
function laNow(){ return new Date(new Date().toLocaleString('en-US',{timeZone:'America/Los_Angeles'})); }
function msToPuzzleReset(){
  var n = laNow(), r = new Date(n);
  r.setHours(0,0,0,0);
  if(r <= n) r.setDate(r.getDate()+1);
  return r - n;
}
function fmtCountdown(ms){
  var s = Math.max(0, Math.floor(ms/1000));
  function p(x){ return String(x).padStart(2,'0'); }
  return p(Math.floor(s/3600))+':'+p(Math.floor(s%3600/60))+':'+p(s%60);
}
function tickDealCountdowns(){
  var t = fmtCountdown(msToPuzzleReset());
  document.querySelectorAll('[data-countdown]').forEach(function(el){ el.textContent = t; });
}
setInterval(tickDealCountdowns, 1000);

renderDeals();
tickDealCountdowns();
