import { Kit, OrderDetails } from '../types';

// --- IMPORTANT ---
// PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyzHRs380yua0VKTjIpbOlBSmNfKukg2BeqO0nPD7krpldAFI3BkqYXzSsEu-SkxU31sw/exec';

/**
 * Logs an order to a Google Sheet via a deployed Google Apps Script.
 * This function sends the order data to the Apps Script URL, which then
 * securely appends it as a new row in the designated Google Sheet.
 * @param orderDetails - The details of the customer and their order.
 * @param kit - The kit that was ordered.
 */
export const logOrderToSheet = async (orderDetails: OrderDetails, kit: Kit): Promise<void> => {
    if (!APPS_SCRIPT_URL) {
        console.warn('Google Apps Script URL is not set. Skipping sheet logging.');
        return;
    }

    const payload = {
        name: orderDetails.name,
        email: orderDetails.email,
        address: orderDetails.address,
        phone: orderDetails.phone,
        size: orderDetails.size,
        kitName: kit.name,
        team: kit.team,
        price: kit.price.toFixed(2),
    };

    try {
        console.log("Sending order to Google Sheet...");
        
        // We use 'no-cors' mode here as a simple "fire-and-forget" mechanism.
        // Google Apps Script web apps have specific redirect behaviors after a POST
        // that can cause CORS errors in the browser if we try to read the response.
        // By removing the 'Content-Type' header, we allow the browser to correctly
        // send the stringified JSON as 'text/plain', which the Apps Script can parse.
        const response = await fetch(APPS_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify(payload),
        });

        // Since we are using 'no-cors', we can't inspect the response.
        // We assume success if the fetch call itself doesn't throw an error.
        console.log("Order data successfully sent to Google Sheet endpoint.");

    } catch (error) {
        // This will catch network errors (e.g., user is offline, URL is wrong).
        console.error('Error sending data to Google Sheet:', error);
        // We throw the error so the calling function is aware of the failure.
        throw new Error('Failed to log order to Google Sheet.');
    }
};