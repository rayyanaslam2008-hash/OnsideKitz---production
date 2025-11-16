
export interface ShopifyKitVariant {
    id: string;
    title: string; // This will be the size, e.g., "S", "M", "L"
}

export interface ShopifyKit {
    id: string;
    name: string;
    team: string;
    year: string;
    price: number;
    originalPrice?: number;
    imageUrl: string;
    directCheckoutLink?: string;
    variants: ShopifyKitVariant[];
}

export interface CartItem {
    kit: ShopifyKit;
    variant: ShopifyKitVariant;
    quantity: number;
}


// FIX: Add missing type definitions for a mock/deprecated flow to resolve compilation errors.
export type KitSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface Kit {
    id: number;
    name: string;
    team: string;
    year: string;
    price: number;
    originalPrice?: number;
    imageUrl: string;
    sizes: KitSize[];
}

export interface OrderDetails {
    name: string;
    email: string;
    address: string;
    phone: string;
    size: KitSize;
}

export type OrderStatus = 'New' | 'Processing' | 'Shipped' | 'Completed' | 'Cancelled';

export interface FullOrder {
    id: string;
    details: OrderDetails;
    kit: Kit;
    createdAt: Date;
    status: OrderStatus;
}
