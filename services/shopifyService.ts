
import { ShopifyKit, CartItem } from '../types';

// --- CONFIGURATION ---
// 1. Replace 'YOUR_STORE_NAME' with your Shopify store's handle (e.g., 'onsidekitz-24').
// 2. The access token has been added for you.
export const SHOPIFY_STORE_NAME = 'onsidekitz'; 
const SHOPIFY_STOREFRONT_ACCESS_TOKEN = "ab4f5de7b51d2dbe431422e7803d7f89";

const SHOPIFY_API_URL = `https://${SHOPIFY_STORE_NAME}.myshopify.com/api/2024-07/graphql.json`;

const fetchShopifyAPI = async (query: string, variables?: object) => {
    const response = await fetch(SHOPIFY_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Shopify-Storefront-Access-Token': SHOPIFY_STOREFRONT_ACCESS_TOKEN,
        },
        body: JSON.stringify({ query, variables }),
    });

    if (!response.ok) {
        const errorBody = await response.text();
        console.error(`Shopify API Error: ${response.statusText}`, errorBody);
        throw new Error(`Shopify API Error: ${response.statusText}`);
    }

    const jsonResponse = await response.json();
    if (jsonResponse.errors) {
        const errorMessages = jsonResponse.errors.map((e: any) => e.message).join(', ');
        console.error("Shopify GraphQL Errors:", errorMessages);
        throw new Error(`Shopify Error: ${errorMessages}`);
    }
    return jsonResponse;
};

const GetProductsQuery = `
  query GetProducts {
    products(first: 50) {
      edges {
        node {
          id
          title
          handle
          description
          priceRange {
            minVariantPrice {
              amount
            }
          }
          compareAtPriceRange {
            maxVariantPrice {
              amount
            }
          }
          images(first: 1) {
            edges {
              node {
                url
              }
            }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
              }
            }
          }
        }
      }
    }
  }
`;


// Function to parse the team name from a Shopify product title.
// Example: "Manchester United 2026 Home Kit" -> "Manchester United"
const parseTeamName = (title: string): string => {
    const yearMatch = title.match(/\s\d{4}\s/);
    if (yearMatch && yearMatch.index) {
        return title.substring(0, yearMatch.index).trim();
    }
    // Fallback if the format is different
    const knownKitTerms = ['Home Kit', 'Away Kit', 'Third Kit', 'Special Edition'];
    for (const term of knownKitTerms) {
        if (title.includes(term)) {
            return title.split(term)[0].trim();
        }
    }
    return title.split(' ')[0] || "Unknown Team";
}


export const fetchKitsFromShopify = async (): Promise<ShopifyKit[]> => {
    const response = await fetchShopifyAPI(GetProductsQuery);
    const products = response.data?.products?.edges || [];

    const kits = products.map((edge: any): ShopifyKit => {
        const product = edge.node;
        const originalPrice = parseFloat(product.compareAtPriceRange?.maxVariantPrice?.amount);

        return {
            id: product.id,
            name: product.title.replace(parseTeamName(product.title), '').trim(),
            team: parseTeamName(product.title),
            year: product.title.match(/\d{4}/)?.[0] || new Date().getFullYear().toString(),
            price: parseFloat(product.priceRange.minVariantPrice.amount),
            originalPrice: (originalPrice && originalPrice > 0) ? originalPrice : undefined,
            imageUrl: product.images.edges[0]?.node.url,
            variants: product.variants.edges.map((variantEdge: any) => ({
                id: variantEdge.node.id,
                title: variantEdge.node.title,
            })),
        };
    });

    // Find the AC Milan kit and modify it with the special link
    return kits.map(kit => {
        if (kit.team.includes('AC Milan')) {
            return {
                ...kit,
                name: '2026 Home Kit',
                year: '2025-2026',
                directCheckoutLink: 'https://onsidekitz.myshopify.com/checkouts/cn/hWN5LahwbDzK6VWr3eH24bbN/en-ca?_r=AQABmZkRvt2niLb6LdUE36qqtxuBFdxe8TcRKDxOqSmqwbw'
            };
        }
        return kit;
    });
};

const CartCreateMutation = `
  mutation createCart($input: CartInput!) {
    cartCreate(input: $input) {
      cart {
        id
        checkoutUrl
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export const createShopifyCheckoutWithCart = async (cartItems: CartItem[]): Promise<string> => {
    const lineItems = cartItems.map(item => ({
        merchandiseId: item.variant.id,
        quantity: item.quantity,
    }));
    
    const variables = {
        input: {
            lines: lineItems
        }
    };
    
    const response = await fetchShopifyAPI(CartCreateMutation, variables);
    
    const { cart, userErrors } = response.data.cartCreate;

    if (userErrors && userErrors.length > 0) {
        const errorMessages = userErrors.map((e: any) => e.message).join(', ');
        throw new Error(`Error creating checkout: ${errorMessages}`);
    }

    if (!cart?.checkoutUrl) {
        throw new Error('Could not retrieve checkout URL from Shopify.');
    }
    
    return cart.checkoutUrl;
};
