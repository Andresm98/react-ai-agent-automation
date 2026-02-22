export const submitContactForm = async (data) => {
    const webhookUrl = 'https://anaxapeiron.app.n8n.cloud/webhook/path-configuration-2202026';

    // Abstracting network request
    const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error('Network format failure');
    }
    return true;
};
