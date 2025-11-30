// function to Login user via API
import { ROOT_URL } from "./apiNote";

export async function userLogin({username, password}) {
     const response = await fetch(`${ROOT_URL}/api/token/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({username, password})
    });
    
    if (!response.ok) {
        throw new Error('Login failed. Please check your credentials and try again.');
    }

    const data = await response.json();
    
    return data; // typically contains access and refresh tokens
}