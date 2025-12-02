export interface IProduct {
    id: number;
    name: string;
    category: string;
    image: string;
    rating: number;
    price: number;
    description: string;
    isFavorite: boolean;
}


export const Products: IProduct[] = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        image: "public/images/pic-1.jpg",
        rating: 1,
        price: 50,
        description: "Comfortable wireless headphones with noise cancellation and 20-hour battery life.",
        isFavorite: true,
    },
    {
        id: 2,
        name: "Smartphone",
        category: "Electronics",
        image: "public/images/pic-2.jpg",
        rating: 2,
        price: 60,
        description: "Latest smartphone with AMOLED display, powerful processor, and triple-camera system.",
        isFavorite: false,
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "Sportswear",
        image: "public/images/pic-3.jpg",
        rating: 3,
        price: 20,
        description: "Lightweight running shoes with breathable material and cushioned sole for comfort.",
        isFavorite: true,
    },
    {
        id: 4,
        name: "Coffee Maker",
        category: "Home Appliances",
        image: "public/images/pic-4.jpg",
        rating: 4,
        price: 40,
        description: "Automatic coffee maker with programmable timer and self-cleaning function.",
        isFavorite: false,
    },
    {
        id: 5,
        name: "Backpack",
        category: "Accessories",
        image: "public/images/pic-5.jpg",
        rating: 5,
        price: 30,
        description: "Durable waterproof backpack with multiple compartments for travel and daily use.",
        isFavorite: true,
    },
    {
        id: 6,
        name: "Gaming Laptop",
        category: "Electronics",
        image: "public/images/pic-6.jpg",
        rating: 3,
        price: 30,
        description: "High-performance gaming laptop with RTX graphics, 16GB RAM, and 1TB SSD storage.",
        isFavorite: false
    },
    {
        id: 7,
        name: "Office Chair",
        category: "Furniture",
        image: "public/images/pic-7.jpg",
        rating: 4,
        price: 20,
        description: "Ergonomic office chair with adjustable height, lumbar support, and breathable mesh design.",
        isFavorite: true
    },
    {
        id: 8,
        name: "Digital Watch",
        category: "Accessories",
        image: "public/images/pic-8.jpg",
        rating: 3,
        price: 10,
        description: "Stylish digital watch with waterproof design, step counter, and long battery backup.",
        isFavorite: false
    }
]
