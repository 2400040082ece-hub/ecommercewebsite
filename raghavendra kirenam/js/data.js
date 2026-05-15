/**
 * Raghavendra Kiranam - Village Friendly Product Catalog
 * Tailored for rural South Indian households with Telugu + English labels.
 */

const VILLAGE_DATA = {
    shopName: "Raghavendra Kiranam",
    tagline: "మన ఊరి నమ్మకమైన రాఘవేంద్ర కిరాణం",
    phone: "919876543210",

    categories: [
        { id: "all", nameTe: "అన్ని సరుకులు", nameEn: "All Items", icon: "🛒" },
        { id: "rice", nameTe: "బియ్యం & ధాన్యాలు", nameEn: "Rice & Grains", icon: "🌾" },
        { id: "dals", nameTe: "పప్పులు", nameEn: "Dals & Pulses", icon: "🫘" },
        { id: "oils", nameTe: "నూనెలు & నెయ్యి", nameEn: "Oils & Ghee", icon: "🫙" },
        { id: "spices", nameTe: "మసాలాలు & కారాలు", nameEn: "Spices & Masalas", icon: "🌶️" },
        { id: "snacks", nameTe: "స్నాక్స్ & బిస్కెట్లు", nameEn: "Snacks & Biscuits", icon: "🍪" },
        { id: "beverages", nameTe: "టీ & కాఫీ", nameEn: "Tea & Coffee", icon: "☕" },
        { id: "dairy", nameTe: "పాలు & పెరుగు", nameEn: "Dairy Products", icon: "🥛" },
        { id: "vegetables", nameTe: "కూరగాయలు", nameEn: "Vegetables", icon: "🍅" },
        { id: "fruits", nameTe: "పండ్లు", nameEn: "Fruits", icon: "🍌" },
        { id: "soaps", nameTe: "సబ్బులు & సర్ఫ్", nameEn: "Soaps & Household", icon: "🧼" },
        { id: "flours", nameTe: "పిండి రకాలు", nameEn: "Flour & Atta", icon: "🥣" },
        { id: "pickles", nameTe: "పచ్చళ్ళు", nameEn: "Pickles", icon: "🥭" },
        { id: "drinks", nameTe: "కూల్ డ్రింక్స్", nameEn: "Cool Drinks", icon: "🥤" },
        { id: "bakery", nameTe: "బేకింగ్ & రస్క్", nameEn: "Bakery Items", icon: "🍞" },
        { id: "essentials", nameTe: "రోజువారీ అవసరాలు", nameEn: "Daily Essentials", icon: "⚡" }
    ],

    banners: [
        {
            id: "f1",
            titleTe: "సంక్రాంతి మరియు పండుగ ఆఫర్లు!",
            titleEn: "Sankranti & Festival Super Deals!",
            descTe: "నూనెలు, బెల్లం మరియు పప్పులపై ప్రత్యేక ధరలు",
            descEn: "Special lowest wholesale village prices on cooking setup",
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
            tag: "పండుగ స్పెషల్"
        },
        {
            id: "f2",
            titleTe: "నెలవారీ సరుకుల కాంబో ప్యాక్",
            titleEn: "Family Monthly Kirana Combo",
            descTe: "4 గురు కుటుంబానికి సరిపడా సరుకులు ఒకే ప్యాక్‌లో",
            descEn: "Sorted unadulterated items delivered right to your house",
            image: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?auto=format&fit=crop&w=800&q=80",
            tag: "నెలవారీ పొదుపు"
        }
    ],

    monthlyCombos: [
        {
            id: "cb1",
            nameTe: "చిన్న కుటుంబం ప్యాక్ (Small Family Kit)",
            price: 2450,
            oldPrice: 2800,
            badge: "₹350 ఆదా",
            items: ["సోనా మసూరి బియ్యం 25kg", "కంది పప్పు 2kg", "ఫ్రీడమ్ నూనె 2L", "టాటా ఉప్పు 1kg", "పసుపు/కారం సెట్", "సర్ఫ్ ఎక్సెల్ 1kg"]
        },
        {
            id: "cb2",
            nameTe: "పెద్ద కుటుంబం కాంబో (Joint Family Kirana Pack)",
            price: 4800,
            oldPrice: 5500,
            badge: "హోల్‌సేల్ ధర",
            items: ["పాత బియ్యం బస్తా 50kg", "కంది పప్పు 4kg", "పల్లి నూనె 5L", "గేదె నెయ్యి 1kg", "పంచదార 3kg", "సబ్బులు/మసాలాల బాక్స్"]
        }
    ],

    reviews: [
        {
            villager: "పెద్ద రామయ్య (Pedda Ramayya)",
            area: "తూర్పు వీధి (East Street)",
            text: "మా అబ్బాయి ఫోన్లో సరుకులు సెలెక్ట్ చేసి పంపాడు, లక్ష్మీ కిరాణా షాపు వాళ్ళు అరగంటలో ఇంటికి తెచ్చారు. నాణ్యత చాలా బాగుంది."
        },
        {
            villager: "వెంకటమ్మ (Venkatamma)",
            area: "గుడి దగ్గర (Near Temple)",
            text: "చేతితో రాసిన చీటీ ఫోటో తీస్తే చాలు, సరుకులు అన్నీ స్క్రీన్ మీద కనిపిస్తున్నాయి. నాకు చదవడం రాకపోయినా బొమ్మలు చూసి ఆర్డర్ పెట్టాను."
        }
    ],

    // Mapped items for AI Slip to cart Simulation
    handwrittenSlipSimulation: [
        { id: "p1", nameTe: "సోనా మసూరి బియ్యం", qty: 1, price: 1350 },
        { id: "p3", nameTe: "కంది పప్పు", qty: 2, price: 160 },
        { id: "p4", nameTe: "ఫ్రీడమ్ సన్‌ఫ్లవర్ ఆయిల్", qty: 2, price: 125 },
        { id: "p6", nameTe: "పల్లెటూరి గేదె నెయ్యి", qty: 1, price: 550 },
        { id: "p10", nameTe: "టాటా టీ పొడి", qty: 1, price: 135 }
    ],

    products: [
        // ── Rice & Grains ──────────────────────────────────────
        {
            id:"p1", category:"rice",
            nameTe:"సోనా మసూరి బియ్యం", nameEn:"Sona Masuri Raw Rice",
            price:1350, oldPrice:1550, unit:"25 kg Bag", badge:"Best Quality",
            img:"https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p1b", category:"rice",
            nameTe:"బాస్మతి బియ్యం", nameEn:"Basmati Rice – Long Grain",
            price:220, oldPrice:260, unit:"5 kg Bag", badge:"Fragrant",
            img:"https://images.unsplash.com/photo-1536304993881-ff86e0c9b1f5?w=400&q=80",
            mostBought:false, isEssential:false
        },
        {
            id:"p2", category:"rice",
            nameTe:"ఇడ్లీ రవ్వ", nameEn:"Idli Rava (Semolina)",
            price:55, oldPrice:65, unit:"1 kg Pack", badge:"Fresh Pack",
            img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
            mostBought:false, isEssential:true
        },
        {
            id:"p2b", category:"rice",
            nameTe:"రాగి పిండి", nameEn:"Ragi Flour – Finger Millet",
            price:80, oldPrice:95, unit:"1 kg", badge:"Healthy",
            img:"https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80",
            mostBought:false, isEssential:false
        },

        // ── Dals & Pulses ──────────────────────────────────────
        {
            id:"p3", category:"dals",
            nameTe:"కంది పప్పు", nameEn:"Toor Dal (Split Pigeon Pea)",
            price:160, oldPrice:185, unit:"1 kg", badge:"No Polish",
            img:"https://images.unsplash.com/photo-1585996684713-3983226a382c?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p3b", category:"dals",
            nameTe:"మినప పప్పు", nameEn:"Urad Dal – Black Gram",
            price:140, oldPrice:160, unit:"1 kg", badge:"For Idli",
            img:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80",
            mostBought:false, isEssential:true
        },
        {
            id:"p3c", category:"dals",
            nameTe:"పెసర పప్పు", nameEn:"Moong Dal – Green Gram",
            price:130, oldPrice:150, unit:"500 g", badge:"Light Meal",
            img:"https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80",
            mostBought:false, isEssential:true
        },
        {
            id:"p3d", category:"dals",
            nameTe:"చనా పప్పు", nameEn:"Chana Dal – Bengal Gram",
            price:120, oldPrice:140, unit:"1 kg", badge:"Protein Rich",
            img:"https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=400&q=80",
            mostBought:false, isEssential:false
        },

        // ── Oils & Ghee ────────────────────────────────────────
        {
            id:"p4", category:"oils",
            nameTe:"సన్‌ఫ్లవర్ ఆయిల్", nameEn:"Sunflower Cooking Oil",
            price:145, oldPrice:170, unit:"1 Litre Pouch", badge:"Most Sold",
            img:"https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p5", category:"oils",
            nameTe:"గానుగ పల్లి నూనె", nameEn:"Cold-Pressed Groundnut Oil",
            price:260, oldPrice:300, unit:"1 Litre Bottle", badge:"Pure",
            img:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80",
            mostBought:false, isEssential:false
        },
        {
            id:"p6", category:"oils",
            nameTe:"గేదె నెయ్యి", nameEn:"Pure Buffalo Desi Ghee",
            price:550, oldPrice:620, unit:"1 kg Jar", badge:"Village Made",
            img:"https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p6b", category:"oils",
            nameTe:"కొబ్బరి నూనె", nameEn:"Virgin Coconut Oil",
            price:320, oldPrice:370, unit:"500 ml Bottle", badge:"Hair & Cook",
            img:"https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&q=80",
            mostBought:false, isEssential:false
        },

        // ── Spices & Masalas ───────────────────────────────────
        {
            id:"p7", category:"spices",
            nameTe:"గుంటూరు ఎండు కారం", nameEn:"Guntur Red Chilli Powder",
            price:220, oldPrice:260, unit:"1 kg", badge:"Hot & Spicy",
            img:"https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p8", category:"spices",
            nameTe:"పసుపు పొడి", nameEn:"Pure Turmeric Powder",
            price:60, oldPrice:75, unit:"250 g", badge:"Organic",
            img:"https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&q=80",
            mostBought:false, isEssential:true
        },
        {
            id:"p8b", category:"spices",
            nameTe:"జీలకర్ర", nameEn:"Cumin Seeds (Jeera)",
            price:90, oldPrice:110, unit:"250 g", badge:"Aromatic",
            img:"https://images.unsplash.com/photo-1599909533731-d7cfe68f7d14?w=400&q=80",
            mostBought:false, isEssential:true
        },
        {
            id:"p8c", category:"spices",
            nameTe:"కోర్సు ఉప్పు", nameEn:"Rock Salt – Sendha Namak",
            price:40, oldPrice:50, unit:"1 kg Pack", badge:"Pure Salt",
            img:"https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p8d", category:"spices",
            nameTe:"ధనియాల పొడి", nameEn:"Coriander Powder (Dhaniya)",
            price:65, oldPrice:80, unit:"200 g", badge:"Fresh Ground",
            img:"https://images.unsplash.com/photo-1568581397096-e478ac7bf375?w=400&q=80",
            mostBought:false, isEssential:true
        },
        {
            id:"p8e", category:"spices",
            nameTe:"నల్ల మిరియాలు", nameEn:"Black Pepper Whole",
            price:110, oldPrice:130, unit:"100 g", badge:"Strong",
            img:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
            mostBought:false, isEssential:false
        },

        // ── Snacks & Biscuits ──────────────────────────────────
        {
            id:"p9", category:"snacks",
            nameTe:"పార్లే-జి బిస్కెట్లు", nameEn:"Parle-G Glucose Biscuits",
            price:50, oldPrice:55, unit:"Big Family Pack", badge:"Kids Fav",
            img:"https://images.unsplash.com/photo-1597315646476-30e7e1c35d42?w=400&q=80",
            mostBought:true, isEssential:false
        },
        {
            id:"p9b", category:"snacks",
            nameTe:"జంతికలు / మురుకు", nameEn:"Murukku Rice Snack",
            price:80, oldPrice:95, unit:"250 g", badge:"Crunchy",
            img:"https://images.unsplash.com/photo-1599490659213-e2b9527bd08c?w=400&q=80",
            mostBought:false, isEssential:false
        },
        {
            id:"p9c", category:"snacks",
            nameTe:"మిక్స్చర్", nameEn:"South Indian Mixture Snack",
            price:70, oldPrice:85, unit:"250 g Pack", badge:"Spicy Mix",
            img:"https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=400&q=80",
            mostBought:false, isEssential:false
        },
        {
            id:"p9d", category:"snacks",
            nameTe:"బూందీ", nameEn:"Boondi – Salted Chickpea Balls",
            price:60, oldPrice:70, unit:"200 g", badge:"Tea Snack",
            img:"https://images.unsplash.com/photo-1606914501449-5a96b6ce24ca?w=400&q=80",
            mostBought:false, isEssential:false
        },

        // ── Tea & Coffee ───────────────────────────────────────
        {
            id:"p10", category:"beverages",
            nameTe:"టాటా టీ పొడి", nameEn:"Tata Tea Premium Leaf",
            price:135, oldPrice:155, unit:"250 g Packet", badge:"Strong Brew",
            img:"https://images.unsplash.com/photo-1556742393-d75f468bfcb0?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p11", category:"beverages",
            nameTe:"బ్రూ ఇన్‌స్టంట్ కాఫీ", nameEn:"Bru Instant Coffee Powder",
            price:90, oldPrice:99, unit:"100 g Jar", badge:"Instant",
            img:"https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80",
            mostBought:false, isEssential:true
        },
        {
            id:"p11b", category:"beverages",
            nameTe:"హోర్లిక్స్", nameEn:"Horlicks Health Drink",
            price:210, oldPrice:240, unit:"500 g Jar", badge:"Kids Energy",
            img:"https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=400&q=80",
            mostBought:false, isEssential:false
        },

        // ── Dairy Products ─────────────────────────────────────
        {
            id:"p12", category:"dairy",
            nameTe:"తాజా పాలు", nameEn:"Fresh Toned Milk Packet",
            price:33, oldPrice:35, unit:"500 ml Sachet", badge:"Daily Fresh",
            img:"https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p12b", category:"dairy",
            nameTe:"పెరుగు", nameEn:"Fresh Curd (Dahi)",
            price:28, oldPrice:32, unit:"400 g Cup", badge:"Thick Curd",
            img:"https://images.unsplash.com/photo-1488477181228-c1fb633a4c57?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p12c", category:"dairy",
            nameTe:"పనీర్", nameEn:"Fresh Paneer Cottage Cheese",
            price:95, oldPrice:110, unit:"200 g Block", badge:"Soft Fresh",
            img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80",
            mostBought:false, isEssential:false
        },

        // ── Vegetables ─────────────────────────────────────────
        {
            id:"p13", category:"vegetables",
            nameTe:"నాటు టమోటాలు", nameEn:"Country Red Tomatoes",
            price:30, oldPrice:40, unit:"1 kg", badge:"Farm Fresh",
            img:"https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p13b", category:"vegetables",
            nameTe:"ఉల్లిపాయలు", nameEn:"Red Onion (Ulli)",
            price:40, oldPrice:55, unit:"1 kg", badge:"Must Have",
            img:"https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p13c", category:"vegetables",
            nameTe:"ఆలూ / బంగాళాదుంపలు", nameEn:"Potatoes (Bangaladumpa)",
            price:35, oldPrice:45, unit:"1 kg", badge:"Daily Veg",
            img:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p13d", category:"vegetables",
            nameTe:"వంకాయలు", nameEn:"Brinjal / Eggplant",
            price:25, oldPrice:35, unit:"500 g", badge:"Village Pick",
            img:"https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=400&q=80",
            mostBought:false, isEssential:false
        },
        {
            id:"p13e", category:"vegetables",
            nameTe:"కాకరకాయ", nameEn:"Bitter Gourd (Karela)",
            price:30, oldPrice:40, unit:"500 g", badge:"Healthy",
            img:"https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=400&q=80",
            mostBought:false, isEssential:false
        },

        // ── Fruits ─────────────────────────────────────────────
        {
            id:"p14", category:"fruits",
            nameTe:"అరటిపండ్లు", nameEn:"Yellow Bananas (Robusta)",
            price:45, oldPrice:55, unit:"Dozen (12 pcs)", badge:"Pooja Use",
            img:"https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p14b", category:"fruits",
            nameTe:"తాజా మామిడి పండ్లు", nameEn:"Fresh Mango – Banginapalli",
            price:120, oldPrice:150, unit:"1 kg (3-4 pcs)", badge:"Season Best",
            img:"https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80",
            mostBought:false, isEssential:false
        },
        {
            id:"p14c", category:"fruits",
            nameTe:"ఆపిల్ పండ్లు", nameEn:"Shimla Apple – Red",
            price:180, oldPrice:210, unit:"1 kg (4-5 pcs)", badge:"Juicy",
            img:"https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400&q=80",
            mostBought:false, isEssential:false
        },

        // ── Soaps & Household ──────────────────────────────────
        {
            id:"p15", category:"soaps",
            nameTe:"సంతూర్ సబ్బు", nameEn:"Santoor Sandalwood Soap",
            price:55, oldPrice:65, unit:"4 Bars Bundle", badge:"Turmeric",
            img:"https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p16", category:"soaps",
            nameTe:"సర్ఫ్ ఎక్సెల్ పొడి", nameEn:"Surf Excel Washing Powder",
            price:125, oldPrice:140, unit:"1 kg Bag", badge:"Deep Clean",
            img:"https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&q=80",
            mostBought:false, isEssential:true
        },
        {
            id:"p16b", category:"soaps",
            nameTe:"కోల్గేట్ పేస్ట్", nameEn:"Colgate Strong Toothpaste",
            price:75, oldPrice:85, unit:"200 g Tube", badge:"Family Pack",
            img:"https://images.unsplash.com/photo-1559839697-71a1d7e52c3f?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p16c", category:"soaps",
            nameTe:"విమ్ బార్", nameEn:"Vim Dishwash Bar",
            price:35, oldPrice:40, unit:"200 g Bar", badge:"Grease Cut",
            img:"https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400&q=80",
            mostBought:false, isEssential:true
        },

        // ── Flour & Atta ───────────────────────────────────────
        {
            id:"p17", category:"flours",
            nameTe:"గోధుమ పిండి (ఆశీర్వాద్)", nameEn:"Aashirvaad Whole Wheat Atta",
            price:245, oldPrice:280, unit:"5 kg Bag", badge:"Soft Rotis",
            img:"https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p17b", category:"flours",
            nameTe:"సెనగ పిండి", nameEn:"Besan – Chickpea Flour",
            price:70, oldPrice:85, unit:"500 g Pack", badge:"For Pakoda",
            img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
            mostBought:false, isEssential:false
        },
        {
            id:"p17c", category:"flours",
            nameTe:"బియ్యపు పిండి", nameEn:"Rice Flour – Fine Ground",
            price:50, oldPrice:60, unit:"1 kg", badge:"Murukku Ready",
            img:"https://images.unsplash.com/photo-1536304993881-ff86e0c9b1f5?w=400&q=80",
            mostBought:false, isEssential:true
        },

        // ── Pickles ────────────────────────────────────────────
        {
            id:"p18", category:"pickles",
            nameTe:"ఆవకాయ పచ్చడి", nameEn:"Avakaya Raw Mango Pickle",
            price:180, oldPrice:210, unit:"500 g Jar", badge:"Traditional",
            img:"https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=400&q=80",
            mostBought:true, isEssential:false
        },
        {
            id:"p18b", category:"pickles",
            nameTe:"గోంగూర పచ్చడి", nameEn:"Gongura Sorrel Leaf Pickle",
            price:150, oldPrice:175, unit:"400 g Jar", badge:"Andhra Special",
            img:"https://images.unsplash.com/photo-1582576163090-09d3b6f8a969?w=400&q=80",
            mostBought:false, isEssential:false
        },
        {
            id:"p18c", category:"pickles",
            nameTe:"నిమ్మకాయ పచ్చడి", nameEn:"Lemon Pickle – Nimma Kaaya",
            price:120, oldPrice:140, unit:"300 g Jar", badge:"Tangy",
            img:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
            mostBought:false, isEssential:false
        },

        // ── Cool Drinks ────────────────────────────────────────
        {
            id:"p19", category:"drinks",
            nameTe:"థమ్స్ అప్", nameEn:"Thums Up Cola Drink",
            price:45, oldPrice:50, unit:"750 ml Bottle", badge:"Chilled",
            img:"https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80",
            mostBought:true, isEssential:false
        },
        {
            id:"p19b", category:"drinks",
            nameTe:"లిమ్కా లెమన్", nameEn:"Limca Lemon Soda",
            price:40, oldPrice:45, unit:"600 ml Bottle", badge:"Lemon Fresh",
            img:"https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=400&q=80",
            mostBought:false, isEssential:false
        },
        {
            id:"p19c", category:"drinks",
            nameTe:"మాజా మామిడి జ్యూస్", nameEn:"Maaza Mango Fruit Drink",
            price:35, oldPrice:40, unit:"250 ml Tetra Pack", badge:"Mango Love",
            img:"https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?w=400&q=80",
            mostBought:true, isEssential:false
        },

        // ── Bakery Items ───────────────────────────────────────
        {
            id:"p20", category:"bakery",
            nameTe:"మిల్క్ బ్రెడ్", nameEn:"Soft Milk White Bread",
            price:35, oldPrice:40, unit:"400 g Loaf", badge:"For Tea",
            img:"https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80",
            mostBought:true, isEssential:false
        },
        {
            id:"p20b", category:"bakery",
            nameTe:"రస్క్ బిస్కెట్", nameEn:"Rusk Toast Biscuits",
            price:45, oldPrice:55, unit:"200 g Pack", badge:"Dip in Tea",
            img:"https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80",
            mostBought:false, isEssential:false
        },
        {
            id:"p20c", category:"bakery",
            nameTe:"క్రీమ్ రోల్స్", nameEn:"Cream Roll – Sweet Bakery",
            price:15, oldPrice:18, unit:"Per Piece", badge:"Fresh Daily",
            img:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80",
            mostBought:false, isEssential:false
        },

        // ── Daily Essentials ───────────────────────────────────
        {
            id:"p21", category:"essentials",
            nameTe:"టాటా ఉప్పు", nameEn:"Tata Salt – Iodized",
            price:22, oldPrice:25, unit:"1 kg Pack", badge:"Must Buy",
            img:"https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p21b", category:"essentials",
            nameTe:"పంచదార", nameEn:"White Sugar (Shakkar)",
            price:46, oldPrice:52, unit:"1 kg", badge:"Daily Use",
            img:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p21c", category:"essentials",
            nameTe:"వెల్లుల్లి", nameEn:"Garlic Cloves – Fresh",
            price:60, oldPrice:75, unit:"250 g", badge:"Flavour Base",
            img:"https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=400&q=80",
            mostBought:true, isEssential:true
        },
        {
            id:"p21d", category:"essentials",
            nameTe:"అల్లం", nameEn:"Ginger – Fresh Root",
            price:40, oldPrice:50, unit:"250 g", badge:"For Chutney",
            img:"https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&q=80",
            mostBought:false, isEssential:true
        },
        {
            id:"p21e", category:"essentials",
            nameTe:"దోస కారా పొడి (MDH)", nameEn:"MDH Garam Masala Powder",
            price:85, oldPrice:99, unit:"100 g Pack", badge:"Blended Spice",
            img:"https://images.unsplash.com/photo-1585702958241-1d95e14ff943?w=400&q=80",
            mostBought:false, isEssential:true
        }
    ]
};
