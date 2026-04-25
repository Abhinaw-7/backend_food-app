const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Restaurant = require('./models/Restaurant');
const MenuItem = require('./models/MenuItem');
const Order = require('./models/Order');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const restaurants = [
    {
        name: 'Curry Coast',
        cuisine: 'North Indian',
        location: 'HSR Layout, Bangalore',
        rating: 4.8,
        deliveryTime: '25-35 min',
        distance: '1.2 km',
        isPopular: true,
        isTopRated: true,
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=60',
    },
    {
        name: 'Pasta Junction',
        cuisine: 'Italian & Fusion',
        location: 'Indiranagar, Bangalore',
        rating: 4.6,
        deliveryTime: '30-40 min',
        distance: '2.5 km',
        isPopular: true,
        isTopRated: false,
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=60',
    },
    {
        name: 'Dosa Delight',
        cuisine: 'South Indian',
        location: 'Koramangala, Bangalore',
        rating: 4.9,
        deliveryTime: '15-25 min',
        distance: '0.8 km',
        isPopular: true,
        isTopRated: true,
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=60',
    },
    {
        name: 'The Punjab Grill',
        cuisine: 'Punjabi Special',
        location: 'Whitefield, Bangalore',
        rating: 4.9,
        deliveryTime: '20-30 min',
        distance: '2.8 km',
        isPopular: true,
        isTopRated: true,
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=60',
    },
    {
        name: 'Burger Barn',
        cuisine: 'American & Burgers',
        location: 'BTM Layout, Bangalore',
        rating: 4.5,
        deliveryTime: '20-30 min',
        distance: '1.9 km',
        isPopular: true,
        isTopRated: false,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=60',
    },
    {
        name: 'Dragon Palace',
        cuisine: 'Chinese & Asian',
        location: 'MG Road, Bangalore',
        rating: 4.4,
        deliveryTime: '35-45 min',
        distance: '3.2 km',
        isPopular: false,
        isTopRated: true,
        image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=60',
    },
];

const importData = async () => {
    try {
        // Clear only restaurant/menu/order data — preserve user accounts
        await Order.deleteMany();
        await MenuItem.deleteMany();
        await Restaurant.deleteMany();

        const createdRestaurants = await Restaurant.insertMany(restaurants);
        const [curryCoast, pastaJunction, dosaDelight, punjabGrill, burgerBarn, dragonPalace] = createdRestaurants;

        const menuItems = [
            // ── Curry Coast (North Indian) ──────────────────────
            {
                name: 'Butter Chicken Special',
                price: 349,
                category: 'Main Course',
                isVeg: false,
                bestseller: true,
                description: 'Creamy tomato-based gravy with tender chicken, slow-cooked in a tandoor.',
                image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=60',
                restaurant: curryCoast._id,
            },
            {
                name: 'Dal Makhani',
                price: 249,
                category: 'Main Course',
                isVeg: true,
                bestseller: true,
                description: 'Slow-cooked black lentils in rich butter and cream sauce.',
                image: 'https://images.unsplash.com/photo-1546833998-877b37c2e8ff?auto=format&fit=crop&w=800&q=60',
                restaurant: curryCoast._id,
            },
            {
                name: 'Garlic Naan',
                price: 60,
                category: 'Breads',
                isVeg: true,
                bestseller: false,
                description: 'Soft leavened bread baked in tandoor with fresh garlic and butter.',
                image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=60',
                restaurant: curryCoast._id,
            },
            {
                name: 'Paneer Tikka',
                price: 299,
                category: 'Starters',
                isVeg: true,
                bestseller: true,
                description: 'Grilled paneer cubes marinated in spiced yogurt, charred to perfection.',
                image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=60',
                restaurant: curryCoast._id,
            },
            {
                name: 'Mango Lassi',
                price: 99,
                category: 'Drinks',
                isVeg: true,
                bestseller: false,
                description: 'Chilled blended yogurt drink with fresh Alphonso mango pulp.',
                image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=60',
                restaurant: curryCoast._id,
            },

            // ── Pasta Junction (Italian) ──────────────────────
            {
                name: 'Spaghetti Carbonara',
                price: 399,
                category: 'Pasta',
                isVeg: false,
                bestseller: true,
                description: 'Classic Roman pasta with eggs, pecorino, pancetta, and black pepper.',
                image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=60',
                restaurant: pastaJunction._id,
            },
            {
                name: 'Margherita Pizza',
                price: 349,
                category: 'Pizza',
                isVeg: true,
                bestseller: true,
                description: 'Wood-fired pizza with San Marzano tomatoes, fresh mozzarella, and basil.',
                image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=60',
                restaurant: pastaJunction._id,
            },
            {
                name: 'Penne Arrabbiata',
                price: 329,
                category: 'Pasta',
                isVeg: true,
                bestseller: false,
                description: 'Penne in a spicy garlic and tomato sauce with fresh parsley.',
                image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=60',
                restaurant: pastaJunction._id,
            },
            {
                name: 'Tiramisu',
                price: 199,
                category: 'Desserts',
                isVeg: true,
                bestseller: true,
                description: 'Classic Italian dessert with mascarpone, espresso-soaked ladyfingers.',
                image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=60',
                restaurant: pastaJunction._id,
            },

            // ── Dosa Delight (South Indian) ──────────────────────
            {
                name: 'Masala Dosa',
                price: 120,
                category: 'Breakfast',
                isVeg: true,
                bestseller: true,
                description: 'Crispy rice crepe filled with spiced potato masala, served with chutneys.',
                image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=60',
                restaurant: dosaDelight._id,
            },
            {
                name: 'Idli Sambhar',
                price: 90,
                category: 'Breakfast',
                isVeg: true,
                bestseller: true,
                description: 'Steamed rice cakes served with piping hot lentil soup and coconut chutney.',
                image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=60',
                restaurant: dosaDelight._id,
            },
            {
                name: 'Medu Vada',
                price: 80,
                category: 'Starters',
                isVeg: true,
                bestseller: false,
                description: 'Crispy lentil doughnuts served with coconut chutney and sambhar.',
                image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=60',
                restaurant: dosaDelight._id,
            },
            {
                name: 'Rava Uttapam',
                price: 110,
                category: 'Breakfast',
                isVeg: true,
                bestseller: false,
                description: 'Thick semolina pancake topped with onions, tomatoes, and green chillies.',
                image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=60',
                restaurant: dosaDelight._id,
            },
            {
                name: 'Filter Coffee',
                price: 60,
                category: 'Drinks',
                isVeg: true,
                bestseller: true,
                description: 'Traditional South Indian decoction coffee with frothy milk.',
                image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=60',
                restaurant: dosaDelight._id,
            },

            // ── The Punjab Grill ──────────────────────
            {
                name: 'Amritsari Chicken Tikka',
                price: 379,
                category: 'Starters',
                isVeg: false,
                bestseller: true,
                description: 'Tandoor-smoked chicken marinated in Punjabi spices and mustard oil.',
                image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=60',
                restaurant: punjabGrill._id,
            },
            {
                name: 'Sarson Da Saag',
                price: 249,
                category: 'Main Course',
                isVeg: true,
                bestseller: true,
                description: 'Slow-cooked mustard greens with makki di roti, a Punjabi winter classic.',
                image: 'https://images.unsplash.com/photo-1546833998-877b37c2e8ff?auto=format&fit=crop&w=800&q=60',
                restaurant: punjabGrill._id,
            },
            {
                name: 'Pindi Chole',
                price: 229,
                category: 'Main Course',
                isVeg: true,
                bestseller: false,
                description: 'Spicy chickpeas cooked in tangy tomato gravy with whole spices.',
                image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=60',
                restaurant: punjabGrill._id,
            },
            {
                name: 'Lassi (Sweet)',
                price: 99,
                category: 'Drinks',
                isVeg: true,
                bestseller: true,
                description: 'Thick Amritsari-style sweet yogurt lassi topped with fresh cream.',
                image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=60',
                restaurant: punjabGrill._id,
            },
            {
                name: 'Gulab Jamun',
                price: 99,
                category: 'Desserts',
                isVeg: true,
                bestseller: false,
                description: 'Soft milk-solid dumplings soaked in rose-flavored sugar syrup.',
                image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=60',
                restaurant: punjabGrill._id,
            },

            // ── Burger Barn ──────────────────────
            {
                name: 'Classic Smash Burger',
                price: 279,
                category: 'Burgers',
                isVeg: false,
                bestseller: true,
                description: 'Double smash patty with American cheese, pickles, and special sauce.',
                image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=60',
                restaurant: burgerBarn._id,
            },
            {
                name: 'BBQ Bacon Burger',
                price: 319,
                category: 'Burgers',
                isVeg: false,
                bestseller: true,
                description: 'Juicy beef patty with crispy bacon, cheddar, and smoky BBQ sauce.',
                image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=60',
                restaurant: burgerBarn._id,
            },
            {
                name: 'Veggie Crunch Burger',
                price: 229,
                category: 'Burgers',
                isVeg: true,
                bestseller: false,
                description: 'Crispy veggie patty with coleslaw, cucumber, and sriracha mayo.',
                image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=60',
                restaurant: burgerBarn._id,
            },
            {
                name: 'Loaded Fries',
                price: 159,
                category: 'Sides',
                isVeg: true,
                bestseller: true,
                description: 'Crispy fries topped with cheese sauce, jalapeños, and sour cream.',
                image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=60',
                restaurant: burgerBarn._id,
            },
            {
                name: 'Chocolate Milkshake',
                price: 149,
                category: 'Drinks',
                isVeg: true,
                bestseller: false,
                description: 'Thick creamy chocolate milkshake with whipped cream and a cherry.',
                image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=60',
                restaurant: burgerBarn._id,
            },

            // ── Dragon Palace (Chinese) ──────────────────────
            {
                name: 'Kung Pao Chicken',
                price: 329,
                category: 'Main Course',
                isVeg: false,
                bestseller: true,
                description: 'Stir-fried chicken with peanuts, dried chilies, and Sichuan sauce.',
                image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=60',
                restaurant: dragonPalace._id,
            },
            {
                name: 'Dim Sum Basket',
                price: 249,
                category: 'Starters',
                isVeg: false,
                bestseller: true,
                description: 'Steamed pork and prawn dumplings with chili-ginger dipping sauce.',
                image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=800&q=60',
                restaurant: dragonPalace._id,
            },
            {
                name: 'Veg Fried Rice',
                price: 199,
                category: 'Rice & Noodles',
                isVeg: true,
                bestseller: false,
                description: 'Wok-tossed basmati rice with seasonal veggies, soy sauce, and sesame oil.',
                image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=60',
                restaurant: dragonPalace._id,
            },
            {
                name: 'Chilli Garlic Noodles',
                price: 219,
                category: 'Rice & Noodles',
                isVeg: true,
                bestseller: true,
                description: 'Hakka noodles tossed in a fiery chilli-garlic sauce with spring onions.',
                image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=60',
                restaurant: dragonPalace._id,
            },
            {
                name: 'Honey Chilli Potato',
                price: 179,
                category: 'Starters',
                isVeg: true,
                bestseller: true,
                description: 'Crispy potato strips tossed in a sweet-spicy honey chilli glaze.',
                image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=60',
                restaurant: dragonPalace._id,
            },
        ];

        await MenuItem.insertMany(menuItems);

        console.log(`✅  ${restaurants.length} restaurants and ${menuItems.length} menu items imported!`);
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Order.deleteMany();
        await MenuItem.deleteMany();
        await Restaurant.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed! 🗑️');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
