export function setCookie(name, value, days = 7) {
  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
}

export function getCookie(name) {
  const cookies = document.cookie ? document.cookie.split('; ') : [];
  const foundCookie = cookies.find((cookie) => cookie.startsWith(`${name}=`));

  if (!foundCookie) return null;

  return decodeURIComponent(foundCookie.split('=')[1]);
}

export function removeCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
}
