
import { GoogleGenAI } from "@google/genai";
import { Kit, OrderDetails } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const callGemini = async (prompt: string): Promise<string> => {
     try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating content from Gemini API:", error);
        throw new Error("Failed to generate email content.");
    }
}

export const generateOrderEmail = async (orderDetails: OrderDetails, kit: Kit): Promise<string> => {
    const prompt = `
        You are an order processing assistant for the 'OnsideKitz' store.
        Generate a plain text email body for a new order notification.
        The recipient is the store owner.
        Do not include a "Subject:" line, just the body of the email.
        Be friendly but professional.

        Here are the order details:
        - Customer Name: ${orderDetails.name}
        - Customer Email: ${orderDetails.email}
        - Customer Address: ${orderDetails.address}
        - Customer Phone: ${orderDetails.phone}
        
        - Kit Ordered: ${kit.team} ${kit.name} (${kit.year})
        - Size: ${orderDetails.size}
        - Price: $${kit.price.toFixed(2)}

        Please format this information clearly. Start with a confirmation like "A new order has been placed!".
        End with a friendly closing remark.
    `;
    return callGemini(prompt);
};

export const generateConfirmationEmail = async (orderDetails: OrderDetails, kit: Kit): Promise<string> => {
    const prompt = `
        You are a customer service assistant for the 'OnsideKitz' store.
        Generate a plain text email body for a customer's order confirmation.
        The recipient is the customer who just placed the order.
        Do not include a "Subject:" line, just the body of the email.
        The tone should be enthusiastic and appreciative.

        Start by congratulating the customer, ${orderDetails.name}, on their purchase.
        Confirm the details of their order:
        - Kit: ${kit.team} ${kit.name} (${kit.year})
        - Size: ${orderDetails.size}
        - Total Price: $${kit.price.toFixed(2)}
        
        Mention that the order will be shipped to the following address:
        - Shipping Address: ${orderDetails.address}

        Let them know they will receive another email once the order has shipped.
        End with a warm closing, like "Thanks for choosing OnsideKitz!".
    `;
     return callGemini(prompt);
};