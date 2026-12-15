export function getApiUrl(path) {
    const baseUrl = import.meta.env.VITE_APPSAIL_URL;
    if (!baseUrl) throw new Error('VITE_APPSAIL_URL is not configured for the Appsail backend.');
    return `${baseUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export async function GetToken() {
    if (!window.catalyst?.auth) throw new Error('Catalyst authentication is unavailable.');
    const response = await window.catalyst.auth.generateAuthToken();
    return response.access_token;
}

export default GetToken;
