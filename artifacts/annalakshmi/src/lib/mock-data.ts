export const plans = [
  {
    id: "basic",
    name: "Basic",
    price: 1499,
    description: "Perfect for individuals. 1 meal a day (Lunch or Dinner).",
    features: ["1 Meal/Day", "Standard Menu", "Free Delivery", "Monday - Friday"],
    color: "#FFF5E1",
    popular: false,
  },
  {
    id: "standard",
    name: "Standard",
    price: 2499,
    description: "Great for couples. 2 meals a day (Lunch and Dinner).",
    features: ["2 Meals/Day", "Choice of Veg/Non-Veg", "Free Delivery", "Monday - Saturday"],
    color: "#E8F5E9",
    popular: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: 3999,
    description: "Full day coverage. Breakfast, Lunch, and Dinner.",
    features: ["3 Meals/Day", "Premium Menu Items", "Priority Delivery", "All 7 Days"],
    color: "#E3F2FD",
    popular: false,
  },
  {
    id: "family",
    name: "Family",
    price: 5999,
    description: "For the whole family. 4 portions per meal.",
    features: ["4 Portions/Meal", "Customizable Menu", "Dedicated Support", "All 7 Days"],
    color: "#FCE4EC",
    popular: false,
  },
];

export const weeklyMenu: Record<string, { breakfast: MenuItem; lunch: MenuItem; dinner: MenuItem }> = {
  Monday: {
    breakfast: { id: "b1", name: "Idli & Vada", tamilName: "இட்லி & வடை", description: "Soft fluffy idlis and crispy medu vada with sambar and 3 chutneys.", isVeg: true, calories: 350, ingredients: ["Rice", "Urad Dal", "Channa Dal", "Ginger", "Curry Leaves"] },
    lunch: { id: "l1", name: "South Indian Meals", tamilName: "தென்னிந்திய சாப்பாடு", description: "Rice, Sambar, Rasam, Kootu, Poriyal, Curd, Appalam.", isVeg: true, calories: 650, ingredients: ["Rice", "Toor Dal", "Mixed Vegetables", "Tamarind", "Spices"] },
    dinner: { id: "d1", name: "Chapathi & Veg Kurma", tamilName: "சப்பாத்தி & வெஜ் குருமா", description: "Soft whole wheat chapathis with rich mixed vegetable kurma.", isVeg: true, calories: 420, ingredients: ["Wheat", "Mixed Vegetables", "Coconut", "Cashew", "Spices"] },
  },
  Tuesday: {
    breakfast: { id: "b2", name: "Pongal & Sambar", tamilName: "பொங்கல் & சாம்பார்", description: "Creamy ghee pongal with piping hot sambar and coconut chutney.", isVeg: true, calories: 380, ingredients: ["Rice", "Moong Dal", "Ghee", "Pepper", "Cumin"] },
    lunch: { id: "l2", name: "Curd Rice & Papad", tamilName: "தயிர் சாதம் & பப்பட்", description: "Refreshing curd rice tempered with mustard and curry leaves, with papads.", isVeg: true, calories: 520, ingredients: ["Rice", "Curd", "Mustard", "Curry Leaves", "Pomegranate"] },
    dinner: { id: "d2", name: "Ragi Dosa & Chutney", tamilName: "ராகி தோசை & சட்னி", description: "Crispy ragi dosas with coconut chutney and sambar.", isVeg: true, calories: 390, ingredients: ["Ragi Flour", "Rice Flour", "Coconut", "Green Chilli", "Ginger"] },
  },
  Wednesday: {
    breakfast: { id: "b3", name: "Poori & Potato Masala", tamilName: "பூரி & உருளைக்கிழங்கு மசாலா", description: "Fluffy deep-fried pooris with spiced potato masala.", isVeg: true, calories: 480, ingredients: ["Wheat Flour", "Potato", "Tomato", "Onion", "Spices"] },
    lunch: { id: "l3", name: "Kuzhambu Rice", tamilName: "குழம்பு சாதம்", description: "Rice with tangy tamarind kuzhambu, papad, and pickle.", isVeg: true, calories: 600, ingredients: ["Rice", "Tamarind", "Shallots", "Tomato", "Spices"] },
    dinner: { id: "d3", name: "Idiyappam & Coconut Milk", tamilName: "இடியாப்பம் & தேங்காய் பால்", description: "String hoppers with sweet coconut milk and vegetable stew.", isVeg: true, calories: 360, ingredients: ["Rice Flour", "Coconut", "Mixed Vegetables", "Cardamom"] },
  },
  Thursday: {
    breakfast: { id: "b4", name: "Dosa & Chutney", tamilName: "தோசை & சட்னி", description: "Crispy golden dosas with 3 types of chutney and sambar.", isVeg: true, calories: 340, ingredients: ["Rice", "Urad Dal", "Coconut", "Tomato", "Ginger"] },
    lunch: { id: "l4", name: "Variety Rice Combo", tamilName: "வேரைட்டி சாதம்", description: "Lemon rice, tamarind rice, and coconut rice with papad and pickle.", isVeg: true, calories: 580, ingredients: ["Rice", "Lemon", "Tamarind", "Coconut", "Peanuts"] },
    dinner: { id: "d4", name: "Chapathi & Dal Fry", tamilName: "சப்பாத்தி & டால் ஃப்ரை", description: "Soft chapathis with creamy dal fry and raita.", isVeg: true, calories: 440, ingredients: ["Wheat", "Toor Dal", "Ghee", "Coriander", "Spices"] },
  },
  Friday: {
    breakfast: { id: "b5", name: "Upma & Coconut Chutney", tamilName: "உப்புமா & தேங்காய் சட்னி", description: "Fluffy semolina upma with fresh coconut chutney.", isVeg: true, calories: 310, ingredients: ["Semolina", "Onion", "Green Chilli", "Coconut", "Mustard"] },
    lunch: { id: "l5", name: "Friday Special Meals", tamilName: "வெள்ளி சிறப்பு சாப்பாடு", description: "Rice with special Friday kulambu, payasam dessert, and all sides.", isVeg: true, calories: 720, ingredients: ["Rice", "Mixed Vegetables", "Coconut Milk", "Cardamom", "Cashew"] },
    dinner: { id: "d5", name: "Parota & Salna", tamilName: "பரோட்டா & சால்னா", description: "Flaky layered parotas with rich vegetable salna.", isVeg: true, calories: 510, ingredients: ["Maida", "Egg", "Mixed Vegetables", "Coconut", "Spices"] },
  },
  Saturday: {
    breakfast: { id: "b6", name: "Kichadi & Sambharam", tamilName: "கிச்சடி & சம்பாரம்", description: "Healthy oats kichadi with refreshing buttermilk.", isVeg: true, calories: 290, ingredients: ["Oats", "Mixed Vegetables", "Buttermilk", "Ginger", "Curry Leaves"] },
    lunch: { id: "l6", name: "Chicken Biryani", tamilName: "சிக்கன் பிரியாணி", description: "Fragrant Erode-style chicken biryani with raita and mirchi.", isVeg: false, calories: 780, ingredients: ["Basmati Rice", "Chicken", "Seeraga Samba Rice", "Spices", "Mint"] },
    dinner: { id: "d6", name: "Appam & Veg Stew", tamilName: "ஆப்பம் & வெஜ் ஸ்டூ", description: "Lacy soft appams with rich coconut vegetable stew.", isVeg: true, calories: 400, ingredients: ["Rice Flour", "Coconut Milk", "Mixed Vegetables", "Cardamom"] },
  },
  Sunday: {
    breakfast: { id: "b7", name: "Sunday Special Breakfast", tamilName: "ஞாயிறு சிறப்பு காலை உணவு", description: "Puri masala with halwa and fresh fruit juice.", isVeg: true, calories: 520, ingredients: ["Wheat", "Potato", "Semolina", "Ghee", "Sugar"] },
    lunch: { id: "l7", name: "Full South Indian Sadhya", tamilName: "தமிழ் சாத்வீக சாப்பாடு", description: "Complete traditional spread on banana leaf with 12+ items.", isVeg: true, calories: 850, ingredients: ["Rice", "Multiple Vegetables", "Coconut", "Tamarind", "Multiple Dals"] },
    dinner: { id: "d7", name: "Noodles & Manchurian", tamilName: "நூடுல்ஸ் & மஞ்சூரியன்", description: "Indo-Chinese fried noodles with crispy vegetable manchurian.", isVeg: true, calories: 460, ingredients: ["Noodles", "Mixed Vegetables", "Soy Sauce", "Ginger", "Garlic"] },
  },
};

export interface MenuItem {
  id: string;
  name: string;
  tamilName: string;
  description: string;
  isVeg: boolean;
  calories: number;
  ingredients: string[];
}

export const todayMenu = [
  weeklyMenu.Monday.breakfast,
  weeklyMenu.Monday.lunch,
  weeklyMenu.Monday.dinner,
];

export const customers = [
  { id: "c1", name: "Murugan K", email: "murugan@example.com", phone: "+91 9876543210", plan: "Standard", status: "Active", address: "12, Perundurai Road, Erode", joinDate: "2024-01-15", nextBilling: "2025-07-01", totalSpent: 29988 },
  { id: "c2", name: "Lakshmi S", email: "lakshmi@example.com", phone: "+91 9876543211", plan: "Premium", status: "Active", address: "45, Brough Road, Erode", joinDate: "2024-02-20", nextBilling: "2025-07-01", totalSpent: 47988 },
  { id: "c3", name: "Selvam V", email: "selvam@example.com", phone: "+91 9876543212", plan: "Basic", status: "Paused", address: "7, Chithode Main Road, Erode", joinDate: "2024-03-10", nextBilling: "2025-07-15", totalSpent: 14990 },
  { id: "c4", name: "Priya R", email: "priya@example.com", phone: "+91 9876543213", plan: "Family", status: "Active", address: "23, Veerappanchatram, Erode", joinDate: "2024-04-05", nextBilling: "2025-07-01", totalSpent: 71988 },
  { id: "c5", name: "Karthik M", email: "karthik@example.com", phone: "+91 9876543214", plan: "Standard", status: "Active", address: "89, EVN Road, Erode", joinDate: "2024-05-12", nextBilling: "2025-07-01", totalSpent: 24990 },
  { id: "c6", name: "Devi A", email: "devi@example.com", phone: "+91 9876543215", plan: "Basic", status: "Cancelled", address: "34, Cauvery Nagar, Erode", joinDate: "2024-01-28", nextBilling: "—", totalSpent: 8994 },
  { id: "c7", name: "Rajan S", email: "rajan@example.com", phone: "+91 9876543216", plan: "Premium", status: "Active", address: "15, Modachur Road, Erode", joinDate: "2024-06-01", nextBilling: "2025-07-01", totalSpent: 23994 },
  { id: "c8", name: "Anitha P", email: "anitha@example.com", phone: "+91 9876543217", plan: "Standard", status: "Active", address: "67, Surampatti, Erode", joinDate: "2024-07-20", nextBilling: "2025-07-01", totalSpent: 19992 },
];

export const subscriptions = [
  { id: "s1", customerId: "c1", customerName: "Murugan K", plan: "Standard", status: "Active", startDate: "2024-01-15", nextBilling: "2025-07-01", amount: 2499, deliveries: 142, address: "12, Perundurai Road, Erode" },
  { id: "s2", customerId: "c2", customerName: "Lakshmi S", plan: "Premium", status: "Active", startDate: "2024-02-20", nextBilling: "2025-07-01", amount: 3999, deliveries: 127, address: "45, Brough Road, Erode" },
  { id: "s3", customerId: "c3", customerName: "Selvam V", plan: "Basic", status: "Paused", startDate: "2024-03-10", nextBilling: "2025-07-15", amount: 1499, deliveries: 86, address: "7, Chithode Main Road, Erode" },
  { id: "s4", customerId: "c4", customerName: "Priya R", plan: "Family", status: "Active", startDate: "2024-04-05", nextBilling: "2025-07-01", amount: 5999, deliveries: 108, address: "23, Veerappanchatram, Erode" },
  { id: "s5", customerId: "c5", customerName: "Karthik M", plan: "Standard", status: "Active", startDate: "2024-05-12", nextBilling: "2025-07-01", amount: 2499, deliveries: 95, address: "89, EVN Road, Erode" },
];

export const revenueData = [
  { month: "Jan", revenue: 124500, subscriptions: 42 },
  { month: "Feb", revenue: 138200, subscriptions: 48 },
  { month: "Mar", revenue: 156800, subscriptions: 55 },
  { month: "Apr", revenue: 148900, subscriptions: 52 },
  { month: "May", revenue: 172400, subscriptions: 61 },
  { month: "Jun", revenue: 189600, subscriptions: 67 },
];

export const deliveryData = [
  { day: "Mon", deliveries: 62 },
  { day: "Tue", deliveries: 58 },
  { day: "Wed", deliveries: 71 },
  { day: "Thu", deliveries: 65 },
  { day: "Fri", deliveries: 78 },
  { day: "Sat", deliveries: 89 },
  { day: "Sun", deliveries: 94 },
];

export const planBreakdown = [
  { name: "Basic", value: 22, color: "#F5A623" },
  { name: "Standard", value: 35, color: "#2D6A4F" },
  { name: "Premium", value: 25, color: "#3B82F6" },
  { name: "Family", value: 18, color: "#EF4444" },
];

export const notifications = [
  { id: "n1", title: "Today's Menu Updated", message: "Check out today's special — Sambar Rice with Kootu and Rasam.", time: "2 hours ago", read: false, type: "menu" },
  { id: "n2", title: "Delivery on the Way", message: "Your lunch is being prepared. Estimated delivery: 12:30 PM.", time: "4 hours ago", read: false, type: "delivery" },
  { id: "n3", title: "Subscription Renewed", message: "Your Standard plan has been renewed for June 2025. Amount: ₹2,499.", time: "2 days ago", read: true, type: "billing" },
  { id: "n4", title: "New Offer Available", message: "Refer a friend and get 10% off next month. Share your code: ANNA10.", time: "3 days ago", read: true, type: "offer" },
  { id: "n5", title: "Holiday Notice", message: "Kitchen will be closed on June 17 (holiday). Plan accordingly.", time: "5 days ago", read: true, type: "info" },
];

export const subscriptionHistory = [
  { id: "h1", plan: "Standard", amount: 2499, status: "Paid", startDate: "2025-06-01", endDate: "2025-06-30", txnId: "TXN2025061001" },
  { id: "h2", plan: "Standard", amount: 2499, status: "Paid", startDate: "2025-05-01", endDate: "2025-05-31", txnId: "TXN2025051001" },
  { id: "h3", plan: "Basic", amount: 1499, status: "Paid", startDate: "2025-04-01", endDate: "2025-04-30", txnId: "TXN2025041001" },
  { id: "h4", plan: "Basic", amount: 1499, status: "Paid", startDate: "2025-03-01", endDate: "2025-03-31", txnId: "TXN2025031001" },
];

export const addresses = [
  { id: "a1", label: "Home", name: "Murugan K", address: "12, Perundurai Road", city: "Erode", pincode: "638001", phone: "+91 9876543210", isDefault: true },
  { id: "a2", label: "Office", name: "Murugan K", address: "45, EVN Road, Sathy Colony", city: "Erode", pincode: "638003", phone: "+91 9876543210", isDefault: false },
];

export const faqItems = [
  {
    question: "What areas in Erode do you deliver to?",
    answer: "We deliver across Erode city including Perundurai Road, Brough Road, EVN Road, Chithode, Veerappanchatram, Cauvery Nagar, Surampatti, Modachur Road, and surrounding areas within 15 km of our cloud kitchen.",
  },
  {
    question: "What time will my food be delivered?",
    answer: "Breakfast is delivered between 7:30–9:00 AM, Lunch between 12:00–1:30 PM, and Dinner between 7:30–9:00 PM. You can choose your preferred delivery slot during plan setup.",
  },
  {
    question: "Can I pause my subscription?",
    answer: "Yes! You can pause your subscription from your dashboard up to 2 days before your next billing date. Pauses can be for 1–7 days. Your billing will be adjusted accordingly.",
  },
  {
    question: "Is the food freshly cooked every day?",
    answer: "Absolutely. All meals are prepared fresh every morning in our FSSAI-certified kitchen in Erode. We never use frozen or pre-cooked ingredients.",
  },
  {
    question: "Can I customize my meals?",
    answer: "Premium and Family plan subscribers can customize their meal preferences (spice level, ingredient exclusions). Standard plan customers can choose between Veg and Non-Veg. Basic plan follows the standard menu.",
  },
  {
    question: "What if I miss a delivery?",
    answer: "If you're not home, our delivery partner will attempt delivery twice. If unsuccessful, you can contact us within 2 hours to reschedule. We do not provide refunds for missed deliveries without prior notice.",
  },
  {
    question: "How do I cancel my subscription?",
    answer: "You can cancel anytime from your dashboard. Cancellations made before the 25th of the month will not be charged for the next month. We will process a pro-rated refund for the remaining days.",
  },
  {
    question: "Do you offer trial meals?",
    answer: "Yes! You can order a trial meal for ₹99 before subscribing. Contact us on WhatsApp at +91 9876543210 to arrange a trial delivery.",
  },
];
