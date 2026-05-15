/**
 * Sri Lakshmi Kirana Store - Village Friendly Product Catalog
 * Tailored for rural South Indian households with simple mixed Telugu + English labels.
 */

const VILLAGE_DATA = {
    shopName: "Sri Lakshmi Kirana Store",
    tagline: "మన ఊరి నమ్మకమైన కిరాణా షాపు",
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
        // Rice & Grains
        {
            id: "p1",
            category: "rice",
            nameTe: "పాత సోనా మసూరి బియ్యం బస్తా",
            nameEn: "Old Sona Masuri Rice Sack",
            price: 1350,
            oldPrice: 1550,
            unit: "25 kg బస్తా",
            badge: "పాత బియ్యం",
            img: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?auto=format&fit=crop&w=400&q=80",
            mostBought: true,
            isEssential: true
        },
        {
            id: "p2",
            category: "rice",
            nameTe: "ఇడ్లీ రవ్వ (Idly Ravva)",
            nameEn: "Premium Idli Ravva",
            price: 45,
            oldPrice: 55,
            unit: "1 kg",
            badge: "తాజా ప్యాకింగ్",
            img: "https://images.unsplash.com/photo-1626200419188-f15e569f4e14?auto=format&fit=crop&w=400&q=80",
            mostBought: false,
            isEssential: true
        },

        // Dals & Pulses
        {
            id: "p3",
            category: "dals",
            nameTe: "కంది పప్పు (Kandi Pappu)",
            nameEn: "Pure Toor Dal",
            price: 160,
            oldPrice: 185,
            unit: "1 kg",
            badge: "పాలిష్ లేనిది",
            img: "https://images.unsplash.com/photo-1585996684713-3983226a382c?auto=format&fit=crop&w=400&q=80",
            mostBought: true,
            isEssential: true
        },
        {
            id: "p3b",
            category: "dals",
            nameTe: "మినప గుళ్ళు (Minapa Gullu)",
            nameEn: "Urad Dal Whole",
            price: 140,
            oldPrice: 160,
            unit: "1 kg",
            badge: "స్పెషల్",
            img: "https://images.unsplash.com/photo-1585996684713-3983226a382c?auto=format&fit=crop&w=400&q=80",
            mostBought: false,
            isEssential: true
        },

        // Oils & Ghee
        {
            id: "p4",
            category: "oils",
            nameTe: "ఫ్రీడమ్ సన్‌ఫ్లవర్ ఆయిల్ ప్యాకెట్",
            nameEn: "Freedom Sunflower Oil Pouch",
            price: 125,
            oldPrice: 145,
            unit: "1 లీటర్",
            badge: "ఎక్కువగా కొనేది",
            img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80",
            mostBought: true,
            isEssential: true
        },
        {
            id: "p5",
            category: "oils",
            nameTe: "గానుగ పల్లి నూనె (Groundnut Oil)",
            nameEn: "Pure Cold Pressed Groundnut Oil",
            price: 250,
            oldPrice: 280,
            unit: "1 లీటర్ బాటిల్",
            badge: "స్వచ్ఛమైనది",
            img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=80",
            mostBought: false,
            isEssential: false
        },
        {
            id: "p6",
            category: "oils",
            nameTe: "పల్లెటూరి గేదె నెయ్యి (Pure Buffalo Ghee)",
            nameEn: "Home Made Village Buffalo Ghee",
            price: 550,
            oldPrice: 620,
            unit: "1 kg జార్",
            badge: "ఇంట్లో చేసినది",
            img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80",
            mostBought: true,
            isEssential: true
        },

        // Spices & Masalas
        {
            id: "p7",
            category: "spices",
            nameTe: "గుంటూరు ఎండు కారం (Guntur Red Chilli Powder)",
            nameEn: "Guntur Hot Chilli Powder",
            price: 220,
            oldPrice: 260,
            unit: "1 kg",
            badge: "ఘాటైన కారం",
            img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80",
            mostBought: true,
            isEssential: true
        },
        {
            id: "p8",
            category: "spices",
            nameTe: "పసుపు పొడి (Pure Turmeric Powder)",
            nameEn: "Pasupu Podi",
            price: 60,
            oldPrice: 75,
            unit: "250 గ్రా",
            badge: "సేంద్రీయ",
            img: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=400&q=80",
            mostBought: false,
            isEssential: true
        },

        // Snacks & Biscuits
        {
            id: "p9",
            category: "snacks",
            nameTe: "పార్లే-జి బిస్కెట్లు (Parle-G Family Pack)",
            nameEn: "Parle-G Glucose Biscuits",
            price: 50,
            oldPrice: 55,
            unit: "పెద్ద ప్యాక్",
            badge: "పిల్లలకి ఇష్టం",
            img: "https://images.unsplash.com/photo-1528624991196-857e49eb7244?auto=format&fit=crop&w=400&q=80",
            mostBought: true,
            isEssential: false
        },
        {
            id: "p9b",
            category: "snacks",
            nameTe: "ఊరి జంతికలు / కారప్పూస",
            nameEn: "Village Special Murukku",
            price: 80,
            oldPrice: 95,
            unit: "250 గ్రా",
            badge: "తాజాది",
            img: "https://images.unsplash.com/photo-1599490659213-e2b9527bd08c?auto=format&fit=crop&w=400&q=80",
            mostBought: false,
            isEssential: false
        },

        // Tea & Coffee
        {
            id: "p10",
            category: "beverages",
            nameTe: "టాటా టీ పొడి (Tata Tea Premium)",
            nameEn: "Tata Tea Leaf Powder",
            price: 135,
            oldPrice: 150,
            unit: "250 గ్రా",
            badge: "స్ట్రాంగ్ టీ",
            img: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=400&q=80",
            mostBought: true,
            isEssential: true
        },
        {
            id: "p11",
            category: "beverages",
            nameTe: "బ్రూ ఫిల్టర్ కాఫీ (Bru Coffee Powder)",
            nameEn: "Bru Instant Green Label",
            price: 90,
            oldPrice: 99,
            unit: "100 గ్రా",
            badge: "ఆఫర్",
            img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=400&q=80",
            mostBought: false,
            isEssential: true
        },

        // Dairy Products
        {
            id: "p12",
            category: "dairy",
            nameTe: "హెరిటేజ్ పాలు (Heritage Fresh Milk)",
            nameEn: "Heritage Toned Milk Packet",
            price: 33,
            oldPrice: 35,
            unit: "500 ml",
            badge: "ప్రతిరోజూ వచ్చేవి",
            img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80",
            mostBought: true,
            isEssential: true
        },

        // Vegetables
        {
            id: "p13",
            category: "vegetables",
            nameTe: "నాటు టమోటాలు (Country Tomatoes)",
            nameEn: "Local Farm Red Tomatoes",
            price: 30,
            oldPrice: 40,
            unit: "1 kg",
            badge: "తోట నుండి",
            img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80",
            mostBought: true,
            isEssential: true
        },

        // Fruits
        {
            id: "p14",
            category: "fruits",
            nameTe: "పచ్చ అరటిపండ్లు (Robusta Bananas)",
            nameEn: "Green Sweet Bananas",
            price: 45,
            oldPrice: 55,
            unit: "1 డజను",
            badge: "పూజ కోసం",
            img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80",
            mostBought: false,
            isEssential: true
        },

        // Soaps & Household Items
        {
            id: "p15",
            category: "soaps",
            nameTe: "సంతూర్ సబ్బుల బండిల్ (Santoor Soaps Pack)",
            nameEn: "Santoor Sandalwood Combo",
            price: 130,
            oldPrice: 145,
            unit: "4 సబ్బులు",
            badge: "పసుపు, చందనం",
            img: "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?auto=format&fit=crop&w=400&q=80",
            mostBought: true,
            isEssential: true
        },
        {
            id: "p16",
            category: "soaps",
            nameTe: "సర్ఫ్ ఎక్సెల్ పొడి (Surf Excel Detergent)",
            nameEn: "Surf Excel Washing Powder",
            price: 125,
            oldPrice: 140,
            unit: "1 kg",
            badge: "మురికి పోతుంది",
            img: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=400&q=80",
            mostBought: false,
            isEssential: true
        },

        // Flour & Atta
        {
            id: "p17",
            category: "flours",
            nameTe: "ఆశీర్వాద్ గోధుమ పిండి (Aashirvaad Atta)",
            nameEn: "Whole Wheat Atta Bag",
            price: 245,
            oldPrice: 280,
            unit: "5 kg",
            badge: "మెత్తని రోటీలు",
            img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80",
            mostBought: true,
            isEssential: true
        },

        // Pickles
        {
            id: "p18",
            category: "pickles",
            nameTe: "ఆవకాయ పచ్చడి (Traditional Mango Pickle)",
            nameEn: "Avakaya Mango Pickle",
            price: 180,
            oldPrice: 210,
            unit: "500 గ్రా",
            badge: "ఊరగాయ",
            img: "https://images.unsplash.com/photo-1582576163090-09d3b6f8a969?auto=format&fit=crop&w=400&q=80",
            mostBought: false,
            isEssential: false
        },

        // Cool Drinks
        {
            id: "p19",
            category: "drinks",
            nameTe: "థమ్స్ అప్ పెద్ద బాటిల్ (Thums Up Drink)",
            nameEn: "Thums Up Soft Drink",
            price: 90,
            oldPrice: 95,
            unit: "1.25 లీటర్",
            badge: "చల్లని డ్రింక్",
            img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80",
            mostBought: true,
            isEssential: false
        },

        // Bakery Items
        {
            id: "p20",
            category: "bakery",
            nameTe: "మిల్క్ బ్రెడ్ & రస్క్ ప్యాకెట్",
            nameEn: "Sweet Milk Bread & Rusk",
            price: 40,
            oldPrice: 45,
            unit: "1 ప్యాక్",
            badge: "టీ లోకి",
            img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80",
            mostBought: false,
            isEssential: false
        }
    ]
};
