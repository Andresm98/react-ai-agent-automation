export const sendMessageToWebhook = async (data) => {
    const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;

    const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error('Network format failure');
    }

    // Parse to get { respuesta: "..." }
    const responseData = await response.json();
    return responseData;
};

// Backwards compatibility for Contact form
export const submitContactForm = async (data) => {
    return sendMessageToWebhook(data);
};
