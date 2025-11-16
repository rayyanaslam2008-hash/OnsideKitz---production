import { Kit, OrderDetails, FullOrder, OrderStatus } from '../types';

const ORDERS_STORAGE_KEY = 'onsidekitz_orders';

// Helper function to load orders from localStorage
const loadOrders = (): FullOrder[] => {
    try {
        const storedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
        if (storedOrders) {
            // Dates are stored as strings in JSON, so we need to convert them back to Date objects.
            return JSON.parse(storedOrders).map((order: any) => ({
                ...order,
                createdAt: new Date(order.createdAt),
            }));
        }
    } catch (error) {
        console.error("Failed to load orders from localStorage:", error);
    }
    return [];
};

// Helper function to save orders to localStorage
const persistOrders = () => {
    try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch (error) {
        console.error("Failed to save orders to localStorage:", error);
    }
};

// This is a mock database, now persisted in localStorage.
const orders: FullOrder[] = loadOrders();


// In-memory store for rate limiting.
// In a real app, this would be in a database or Redis cache.
const rateLimitStore: { [key: string]: number } = {}; // key: email or phone, value: timestamp (Date.now())
const FIVE_MINUTES_IN_MS = 5 * 60 * 1000;


/**
 * Checks if a user can place an order based on their email or phone number.
 * @param orderDetails The customer's details.
 * @returns An object indicating if the order is allowed