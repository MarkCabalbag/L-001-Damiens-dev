// Launch switch (MASTER-PROMPT 3.3 / 3.4). false = invisible protections on.
export const LAUNCHED = false;

// Only used when LAUNCHED = true
export const CLIENT_DOMAIN = ''; // e.g. 'damiensplumbingservices.com.au'
export const WEB3FORMS_KEY = ''; // client's Web3Forms access key

export const siteUrl = LAUNCHED && CLIENT_DOMAIN ? `https://${CLIENT_DOMAIN}` : '';
export const studio = 'Mark Cabalbag';
