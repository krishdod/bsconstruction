// Apply persisted appearance before the first paint. Invalid or unavailable storage
// keeps the site's default appearance, and the provider uses the same keys.
export const SITE_SETTINGS_BOOTSTRAP = `(function(){var r=document.documentElement,t='dark',l='en';try{var a=localStorage.getItem('bs-site-theme'),b=localStorage.getItem('bs-site-language');if(a==='light'||a==='dark')t=a;if(b==='en'||b==='hi')l=b}catch(e){}r.dataset.theme=t;r.dataset.language=l;r.lang=l;r.style.colorScheme=t})()`;
