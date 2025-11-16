import { Kit, OrderDetails } from "../types";

const OWNER_EMAIL = 'rayyanaslam2008@gmail.com';

/**
 * Sends the order notification email to the store owner.
 * 
 * In a REAL application, this function would make a `fetch` call to a secure backend endpoint.
 * The backend would then use a service like SendGrid, Mailgun, or Resend to send the actual email.
 * This is crucial to protect API keys and manage email sending reliably.
 * 
 * For this simulation, we will log the action and resolve successfully.
 * 
 * @param emailBody The pre-generated body of the email.
 * @param orderDetails The details of the order.
 * @param kit The kit that was ordered.
 */
export const sendOwnerNotification = async (emailBody: string, orderDetails: OrderDetails, kit: Kit): Promise<void> => {
    const subject = `New OnsideKitz Order: ${kit.team} Kit for ${orderDetails.name}`;
    
    console.log("--- SIMULATING SENDING OWNER NOTIFICATION EMAIL ---");
    console.log(`To: ${OWNER_EMAIL}`);
    console.log(`Subject: ${subject}`);
    console.log("Body:");
    console.log(emailBody);
    console.log("-------------------------------------------------");
    
    // This is where you would have your `fetch` call, e.g.:
    /*
    try {
        const response = await fetch('/api/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                to: OWNER_EMAIL,
                subject,
                body: emailBody
            })
        });

        if (!response.ok) {
            throw new Error('Backend failed to send email');
        }

    } catch (error) {
        console.error("Error sending owner notification:", error);
        throw new Error("Could not send order notification to store owner.");
    }
    */
    
    // Simulate a short network delay and resolve.
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve();
        }, 300);
    });
};
