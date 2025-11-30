export const ROOT_URL = "http://127.0.0.1:8000";
// Create functions that fetches the various endpoints of the API from the backend 

// Get Note Endpoint
export async function getNotes() {
    const response = await fetch(`${ROOT_URL}/notes`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        },
    });
    
    // Check if response is ok/successful, else throw error.
    if (!response.ok) {
        throw new Error('Failed to fetch notes. Try again later.');
    }

    const data = await response.json();
    
    return data;
}
