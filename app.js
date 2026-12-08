/* ==========================================================================
   EseLic Storefront — Shared Interactive Engine
   Header/Footer, Currency Conversion, Live Search, Cart Drawer -> checkout.html,
   Mobile Nav, Carousels, Image Fallbacks, Toasts
   ========================================================================== */

const ESELIC_SVGS = {
  storefront: `<svg class="announcement-bar__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M8.20851 3.59154C8.06351 3.59145 7.92312 3.61447 7.79678 3.65646C7.6866 3.69308 7.59378 3.74186 7.51977 3.7956L4.63686 6.54545L3.00391 8.17838L2 6.97063L2.42518 6.54545L6.27536 2.69535C6.29846 2.67226 6.32278 2.65043 6.34822 2.62995C6.60797 2.42091 6.90665 2.26298 7.22328 2.15774C7.53987 2.0525 7.87445 1.99985 8.20909 2M15.7909 2C16.1256 1.99985 16.4601 2.0525 16.7767 2.15774C17.0933 2.26298 17.392 2.42091 17.6518 2.62995C17.6772 2.65043 17.7015 2.67226 17.7246 2.69536L22 6.97072L20.7856 7.8311L19.5 6.54545L16.4802 3.7956C16.4062 3.74186 16.3134 3.69308 16.2032 3.65646" fill="#FFFFFF"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M20.415 8.17838L3.5 8.26363V6.63071L4.63686 6.54545H19.5H20.415V8.17838Z" fill="#FFFFFF"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M5.63636 11.0909V19.2727C5.63636 19.5138 5.73214 19.7451 5.90263 19.9156C6.07312 20.086 6.30435 20.1818 6.54545 20.1818H17.4545C17.6957 20.1818 17.9269 20.086 18.0974 19.9156C18.2679 19.7451 18.3636 19.5138 18.3636 19.2727V11.0909H20.1818V19.2727C20.1818 19.996 19.8945 20.6897 19.383 21.2012C18.8716 21.7127 18.1779 22 17.4545 22H6.54545C5.82214 22 5.12844 21.7127 4.61698 21.2012C4.10552 20.6897 3.81818 19.996 3.81818 19.2727V11.0909H5.63636Z" fill="#FFFFFF"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M9.16244 15.5261C9.6739 15.0146 10.3676 14.7273 11.0909 14.7273H12.9091C13.6324 14.7273 14.3261 15.0146 14.8376 15.5261C15.349 16.0375 15.6364 16.7312 15.6364 17.4545V22H13.8182V17.4545C13.8182 17.2134 13.7224 16.9822 13.5519 16.8117C13.3814 16.6412 13.1502 16.5455 12.9091 16.5455H11.0909C10.8498 16.5455 10.6186 16.6412 10.4481 16.8117C10.2776 16.9822 10.1818 17.2134 10.1818 17.4545V22H8.36364V17.4545C8.36364 16.7312 8.65097 16.0375 9.16244 15.5261Z" fill="#FFFFFF"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M3.5 6.63071V8.26363V10.2671C3.5 10.5082 3.59578 10.7394 3.76627 10.9099C3.93119 11.0748 4.47114 11.0846 4.7037 11.0906C5.02852 11.0671 5.33789 10.9416 5.58741 10.7317C5.60452 10.7173 5.62214 10.7035 5.64026 10.6904C5.90369 10.5001 6.22044 10.3976 6.54545 10.3976C6.87047 10.3976 7.18722 10.5001 7.45065 10.6904C7.46877 10.7035 7.48639 10.7173 7.5035 10.7317C7.74698 10.9366 8.04744 11.061 8.36364 11.0887C8.67983 11.061 8.98029 10.9366 9.22378 10.7317C9.24088 10.7173 9.25851 10.7035 9.27662 10.6904C9.54005 10.5001 9.8568 10.3976 10.1818 10.3976C10.5068 10.3976 10.8236 10.5001 11.087 10.6904C11.1051 10.7035 11.1228 10.7173 11.1399 10.7317C11.3833 10.9366 11.6838 11.061 12 11.0887C12.3162 11.061 12.6167 10.9366 12.8601 10.7317C12.8772 10.7173 12.8949 10.7035 12.913 10.6904C13.1764 10.5001 13.4932 10.3976 13.8182 10.3976C14.1432 10.3976 14.4599 10.5001 14.7234 10.6904C14.7415 10.7035 14.7591 10.7173 14.7762 10.7317C15.0197 10.9366 15.3202 11.061 15.6364 11.0887C15.9526 11.061 16.253 10.9366 16.4965 10.7317C16.5136 10.7173 16.5312 10.7035 16.5494 10.6904C16.8128 10.5001 17.1295 10.3976 17.4545 10.3976C17.7796 10.3976 18.0963 10.5001 18.3597 10.6904C18.3779 10.7035 18.3955 10.7173 18.4126 10.7317C18.6621 10.9416 18.9715 11.0671 19.2963 11.0906C19.5289 11.0846 19.9839 10.9896 20.1488 10.8246C20.3193 10.6542 20.415 10.4229 20.415 10.1818V8.17838V6.54545L22 6.97072V10.1818C22 10.9051 21.7127 11.5988 21.2012 12.1103C20.6897 12.6218 19.996 12.9091 19.2727 12.9091C19.2561 12.9091 19.2394 12.9086 19.2228 12.9077C18.5847 12.8726 17.9718 12.6566 17.4545 12.2877C16.9373 12.6566 16.3244 12.8726 15.6863 12.9077C15.653 12.9095 15.6197 12.9095 15.5864 12.9077C14.9484 12.8726 14.3355 12.6566 13.8182 12.2877C13.3009 12.6566 12.688 12.8726 12.05 12.9077C12.0167 12.9095 11.9833 12.9095 11.95 12.9077C11.312 12.8726 10.6991 12.6566 10.1818 12.2877C9.66455 12.6566 9.05164 12.8726 8.4136 12.9077C8.38032 12.9095 8.34696 12.9095 8.31368 12.9077C7.67563 12.8726 7.06272 12.6566 6.54545 12.2877C6.02819 12.6566 5.41528 12.8726 4.77723 12.9077C4.7606 12.9086 4.74394 12.9091 4.72727 12.9091C4.00395 12.9091 3.31026 12.6218 2.7988 12.1103C2.28734 11.5988 2 10.9051 2 10.1818V6.97063L2.42518 6.54545L3.5 6.63071Z" fill="#FFFFFF"/>
    <path d="M7.79678 3.65646C7.92312 3.61447 8.06351 3.59145 8.20851 3.59154L16.2032 3.65646C16.3134 3.69308 16.4062 3.74186 16.4802 3.7956L19.5 6.54545H20.415L22 6.97072L17.7246 2.69536C17.7015 2.67226 17.6772 2.65043 17.6518 2.62995C17.392 2.42091 17.0933 2.26298 16.7767 2.15774C16.4601 2.0525 16.1256 1.99985 15.7909 2H8.20909C7.87445 1.99985 7.53987 2.0525 7.22328 2.15774C6.90665 2.26298 6.60797 2.42091 6.34822 2.62995C6.32278 2.65043 6.29846 2.67226 6.27536 2.69535L2.42518 6.54545L3.5 6.63071L4.63686 6.54545L7.51977 3.7956C7.59378 3.74186 7.6866 3.69308 7.79678 3.65646Z" fill="#FFFFFF"/>
  </svg>`,
  search: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M11 4C7.13401 4 4 7.13401 4 11C4 14.866 7.13401 18 11 18C14.866 18 18 14.866 18 11C18 7.13401 14.866 4 11 4ZM2 11C2 6.02944 6.02944 2 11 2C15.9706 2 20 6.02944 20 11C20 15.9706 15.9706 20 11 20C6.02944 20 2 15.9706 2 11Z"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M16.7 15.2856L22.4142 20.9999L21 22.4141L15.2858 16.6999L16.7 15.2856Z"/>
  </svg>`,
  cart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M6 8h12l1 12H5L6 8z"/>
    <path d="M9 8V6a3 3 0 0 1 6 0v2"/>
  </svg>`,
  chevronDown: `<svg class="currency-chevron" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M6.00015 7.58582L12.0002 13.5858L18.0002 7.58582L19.4144 9.00003L12.7073 15.7071C12.3167 16.0977 11.6836 16.0977 11.293 15.7071L4.58594 9.00003L6.00015 7.58582Z"/>
  </svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
  </svg>`,
  star: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M12 2.2l2.92 5.92 6.53.95-4.73 4.61 1.12 6.51L12 17.12 6.16 20.19l1.12-6.51-4.73-4.61 6.53-.95L12 2.2z"/>
  </svg>`,
  chevronLeft: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
  chevronRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  quote: `<svg class="testimonial-card__quote-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M15.8 11C12.2 11 9.4 13.7 9.4 17.2C9.4 20.4 11.7 22.8 14.8 23.1C14.4 25.5 12.7 27.5 10.2 28.5L11.6 31C16.1 29.1 19 25.1 19 19.4V17.2C19 13.7 17.6 11 15.8 11ZM30.8 11C27.2 11 24.4 13.7 24.4 17.2C24.4 20.4 26.7 22.8 29.8 23.1C29.4 25.5 27.7 27.5 25.2 28.5L26.6 31C31.1 29.1 34 25.1 34 19.4V17.2C34 13.7 32.6 11 30.8 11Z" fill="#535353"/>
  </svg>`,
  trustShipping: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M14.25 4.5C14.6642 4.5 15 4.83579 15 5.25V9H19.0972C19.2211 9 19.343 9.03067 19.4521 9.08926C19.5612 9.14786 19.6541 9.23255 19.7224 9.33579L22.3752 13.34C22.4566 13.4628 22.5 13.6069 22.5 13.7542V15.75C22.5 16.1642 22.1642 16.5 21.75 16.5H19.5C19.5 18.1568 18.1568 19.5 16.5 19.5C14.8432 19.5 13.5 18.1568 13.5 16.5H9C9 18.1568 7.65684 19.5 6 19.5C4.34316 19.5 3 18.1568 3 16.5H2.25C1.83579 16.5 1.5 16.1642 1.5 15.75V5.25C1.5 4.83579 1.83579 4.5 2.25 4.5H14.25ZM6 15C5.17158 15 4.5 15.6716 4.5 16.5C4.5 17.3284 5.17158 18 6 18L6.0248 17.9998C6.84178 17.9865 7.5 17.3201 7.5 16.5C7.5 15.6716 6.82842 15 6 15ZM16.5 15C15.6716 15 15 15.6716 15 16.5C15 17.3284 15.6716 18 16.5 18L16.5248 17.9998C17.3418 17.9865 18 17.3201 18 16.5C18 15.6716 17.3284 15 16.5 15ZM18.6944 10.5H15V13.9013C15.4413 13.6461 15.9536 13.5 16.5 13.5C17.6104 13.5 18.58 14.1033 19.0987 15H21V13.9801L18.6944 10.5ZM11.7188 10.5H7.78125C7.62593 10.5 7.5 10.6259 7.5 10.7812V11.7188C7.5 11.8741 7.62593 12 7.78125 12H11.7188C11.8741 12 12 11.8741 12 11.7188V10.7812C12 10.6259 11.8741 10.5 11.7188 10.5ZM7.21875 7.5H4.78125C4.62593 7.5 4.5 7.62593 4.5 7.78125V8.71875C4.5 8.87407 4.62593 9 4.78125 9H7.21875C7.37407 9 7.5 8.87407 7.5 8.71875V7.78125C7.5 7.62593 7.37407 7.5 7.21875 7.5Z"/></svg>`,
  trustReturns: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.625 2.625H3.375C2.96016 2.625 2.625 2.96016 2.625 3.375V20.625C2.625 21.0398 2.96016 21.375 3.375 21.375H20.625C21.0398 21.375 21.375 21.0398 21.375 20.625V3.375C21.375 2.96016 21.0398 2.625 20.625 2.625ZM17.0156 13.7273C17.0156 15.0234 15.968 16.0734 14.6789 16.0734H9.85781V17.325C9.85781 17.4586 9.70547 17.5312 9.60234 17.4492L7.04531 15.4406C6.96328 15.3773 6.96328 15.2531 7.04531 15.1898L9.60234 13.1813C9.70547 13.0992 9.85781 13.1742 9.85781 13.3055V14.557H14.6789C15.1383 14.557 15.5109 14.182 15.5109 13.7227V11.8734C15.5109 11.7867 15.5812 11.7141 15.6703 11.7141H16.8586C16.9453 11.7141 17.018 11.7844 17.018 11.8734V13.7273H17.0156ZM16.9547 8.80781L14.3977 10.8164C14.2945 10.8984 14.1422 10.8234 14.1422 10.6922V9.44062H9.32109C8.86172 9.44062 8.48906 9.81562 8.48906 10.275V12.1242C8.48906 12.2109 8.41875 12.2836 8.32969 12.2836H7.14141C7.05469 12.2836 6.98203 12.2133 6.98203 12.1242V10.275C6.98203 8.97891 8.02969 7.92891 9.31875 7.92891H14.1398V6.67734C14.1398 6.54375 14.2922 6.47109 14.3953 6.55313L16.9523 8.56172C17.0367 8.62031 17.0367 8.74453 16.9547 8.80781Z"/></svg>`,
  trustSecure: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.318 3.98203L12.3539 1.26797C12.2578 1.23516 12.1289 1.21875 12 1.21875C11.8711 1.21875 11.7422 1.23516 11.6461 1.26797L3.68203 3.98203C3.4875 4.04766 3.32812 4.27266 3.32812 4.47891V15.7852C3.32812 15.9914 3.46172 16.2633 3.62344 16.3922L11.7023 22.6875C11.7844 22.7508 11.8898 22.7836 11.9977 22.7836C12.1055 22.7836 12.2133 22.7508 12.293 22.6875L20.3719 16.3922C20.5336 16.2656 20.6672 15.9937 20.6672 15.7852V4.47891C20.6719 4.27266 20.5125 4.05 20.318 3.98203ZM16.2773 7.98516L11.2945 14.8453C11.2595 14.8933 11.2137 14.9323 11.1607 14.9591C11.1078 14.986 11.0492 15 10.9898 15C10.9305 15 10.8719 14.986 10.819 14.9591C10.766 14.9323 10.7202 14.8933 10.6852 14.8453L7.72266 10.7672C7.63359 10.643 7.72266 10.4695 7.875 10.4695H9.16875C9.28828 10.4695 9.40313 10.5281 9.47344 10.6242L10.9898 12.7102L14.5266 7.83984C14.5969 7.74375 14.7094 7.68516 14.8312 7.68516H16.125C16.2773 7.6875 16.3664 7.86094 16.2773 7.98516Z"/></svg>`,
  trustSupport: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.7563 5.39531L18.2602 2.90156C18.0841 2.72471 17.8748 2.58439 17.6443 2.48867C17.4139 2.39294 17.1667 2.34369 16.9172 2.34375C16.4086 2.34375 15.9305 2.54297 15.5719 2.90156L12.8859 5.5875C12.7091 5.76358 12.5688 5.97286 12.473 6.20333C12.3773 6.4338 12.3281 6.68091 12.3281 6.93047C12.3281 7.43906 12.5273 7.91719 12.8859 8.27578L14.85 10.2398C14.3903 11.2532 13.7511 12.175 12.9633 12.9609C12.1775 13.7506 11.2557 14.3922 10.2422 14.8547L8.27813 12.8906C8.10205 12.7138 7.89277 12.5735 7.6623 12.4777C7.43183 12.382 7.18472 12.3328 6.93516 12.3328C6.42656 12.3328 5.94844 12.532 5.58985 12.8906L2.90156 15.5742C2.7245 15.7506 2.58406 15.9603 2.48832 16.1912C2.39259 16.4221 2.34346 16.6696 2.34375 16.9195C2.34375 17.4281 2.54297 17.9062 2.90156 18.2648L5.39297 20.7562C5.96485 21.3305 6.75469 21.6562 7.56563 21.6562C7.73672 21.6562 7.90078 21.6422 8.0625 21.6141C11.2219 21.0938 14.3555 19.4133 16.8844 16.8867C19.4109 14.3625 21.0891 11.2312 21.6164 8.0625C21.7758 7.09453 21.4547 6.09844 20.7563 5.39531Z"/></svg>`
};

const StoreState = {
  currencyCode: localStorage.getItem('eselic_currency') || 'USD',
  cart: JSON.parse(localStorage.getItem('eselic_cart') || '[]'),
  listeners: []
};

function getCurrency() {
  return ESELIC_CURRENCIES.find((c) => c.code === StoreState.currencyCode) || ESELIC_CURRENCIES[0];
}

function setCurrency(code) {
  StoreState.currencyCode = code;
  localStorage.setItem('eselic_currency', code);
  updateAllCurrencyUI();
  StoreState.listeners.forEach((fn) => fn());
}

function formatMoney(usdAmount) {
  const cur = getCurrency();
  const converted = usdAmount * cur.rate;
  const formatted = Number.isInteger(converted)
    ? converted.toString()
    : converted.toFixed(2).replace(/\.00$/, '');
  if (cur.code === 'SEK' || cur.code === 'CZK') {
    return `${formatted} ${cur.symbol}`;
  }
  return `${cur.symbol}${formatted}`;
}

function formatPriceRange(minUsd, maxUsd) {
  if (maxUsd && maxUsd > minUsd) {
    return `${formatMoney(minUsd)} - ${formatMoney(maxUsd)}`;
  }
  return formatMoney(minUsd);
}

function buildImgTag(directUrl, alt = '', extraClass = '', loading = 'lazy') {
  const safeAlt = (alt || '').replace(/"/g, '&quot;');
  const proxy = getProxyUrl(directUrl, 1200);
  return `<img src="${directUrl}" data-fallback="${proxy}" alt="${safeAlt}" class="${extraClass}" loading="${loading}" onerror="if(!this.dataset.triedFallback){this.dataset.triedFallback='1';this.src=this.dataset.fallback;}" />`;
}

function buildStarsHtml(count = 5) {
  return `<span class="star-row" aria-label="${count} out of 5 stars">${ESELIC_SVGS.star.repeat(count)}</span>`;
}

function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast__dot"></span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 220ms ease';
    setTimeout(() => toast.remove(), 240);
  }, 2800);
}

function saveCart() {
  localStorage.setItem('eselic_cart', JSON.stringify(StoreState.cart));
  renderCartUI();
}

function addToCart(slug, variantLabel = null, qty = 1, customPrice = null, options = {}) {
  const product = ALL_PRODUCTS.find((p) => p.slug === slug);
  if (!product) return;
  const chosenVariant =
    variantLabel || (product.variants && product.variants[0] ? product.variants[0].label : 'Standard');
  const matchedVariant = product.variants?.find((v) => v.label === chosenVariant);
  const unitPrice = customPrice !== null ? customPrice : matchedVariant ? matchedVariant.price : product.price;
  const compareAt = options.compareAt || (matchedVariant ? matchedVariant.compareAt : product.compareAt) || unitPrice * 2;

  const existing = StoreState.cart.find(
    (item) => item.slug === slug && item.variant === chosenVariant
  );
  if (existing) {
    existing.qty += qty;
  } else {
    StoreState.cart.push({
      slug: product.slug,
      title: product.title,
      variant: chosenVariant,
      price: unitPrice,
      compareAt,
      image: product.images[0],
      qty
    });
  }
  saveCart();
  if (options.redirectToCheckout) {
    window.location.href = 'checkout.html';
    return;
  }
  openCartDrawer();
  showToast('Add product to cart successfully');
}

function updateCartQty(index, delta) {
  if (!StoreState.cart[index]) return;
  StoreState.cart[index].qty += delta;
  if (StoreState.cart[index].qty <= 0) {
    StoreState.cart.splice(index, 1);
  }
  saveCart();
}

function removeCartItem(index) {
  StoreState.cart.splice(index, 1);
  saveCart();
}

function renderSiteChrome(activeNav = 'home') {
  const cur = getCurrency();

  const currencyOptionsHtml = ESELIC_CURRENCIES.map(
    (c) => `
      <button type="button" class="currency-option ${c.code === cur.code ? 'is-selected' : ''}" data-currency="${c.code}">
        <span class="currency-flag">${c.flagSvg}</span>
        <span>${c.label}</span>
      </button>
    `
  ).join('');

  const currencyWidgetHtml = `
    <div class="currency-dropdown" data-currency-dropdown>
      <button type="button" class="currency-trigger" aria-haspopup="listbox" aria-expanded="false">
        <span class="currency-flag" data-cur-flag>${cur.flagSvg}</span>
        <span data-cur-label>${cur.label}</span>
        ${ESELIC_SVGS.chevronDown}
      </button>
      <div class="currency-menu" role="listbox">
        ${currencyOptionsHtml}
      </div>
    </div>
  `;

  const headerMount = document.getElementById('site-header-mount');
  if (headerMount) {
    headerMount.innerHTML = `
      <div class="announcement-bar" id="section-6">
        <div class="announcement-bar__inner">
          ${ESELIC_SVGS.storefront}
          <span>Welcome to our store</span>
        </div>
      </div>

      <header class="site-header">
        <div class="site-header__inner">
          <div style="display:flex;align-items:center;">
            <button type="button" class="mobile-menu-btn" id="open-mobile-nav" aria-label="Open menu">
              ${ESELIC_SVGS.menu}
            </button>
            <nav class="header-nav" aria-label="Main">
              <a href="index.html" class="header-nav__link ${activeNav === 'home' ? 'is-active' : ''}">Home</a>
              <a href="catalog.html" class="header-nav__link ${activeNav === 'catalog' ? 'is-active' : ''}">Catalog</a>
              <a href="contact.html" class="header-nav__link ${activeNav === 'contact' ? 'is-active' : ''}">Contact</a>
            </nav>
          </div>

          <a href="index.html" class="header-logo" aria-label="EseLic Home">
            ${buildImgTag(ESELIC_ASSETS.logo, 'EseLic', '', 'eager')}
          </a>

          <div class="header-actions">
            <button type="button" class="icon-btn" id="open-search-btn" aria-label="Search">
              ${ESELIC_SVGS.search}
            </button>
            ${currencyWidgetHtml}
            <button type="button" class="icon-btn" id="open-cart-btn" aria-label="Cart">
              ${ESELIC_SVGS.cart}
              <span class="cart-badge" id="header-cart-badge">0</span>
            </button>
          </div>
        </div>
      </header>
    `;
  }

  const footerMount = document.getElementById('site-footer-mount');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="footer-inner">
          <div>
            <a href="index.html" class="footer-brand__logo" aria-label="EseLic">
              ${buildImgTag(ESELIC_ASSETS.logo, 'EseLic')}
            </a>
            <ul class="footer-brand__info">
              <li>support@beejuns.com</li>
              <li>Betta Ecom</li>
              <li>30 N Gould St Ste R, Sheridan, WY, 82801, US</li>
              <li>+17373390742</li>
            </ul>
          </div>

          <div>
            <h6 class="footer-col__title">Support</h6>
            <ul class="footer-links">
              <li><a href="order-tracking.html">Order Tracking</a></li>
              <li><a href="contact.html">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h6 class="footer-col__title">Policy</h6>
            <ul class="footer-links">
              <li><a href="policies.html#refund">Return &amp; Refund Policy</a></li>
              <li><a href="policies.html#privacy">Privacy Policy</a></li>
              <li><a href="policies.html#shipping">Shipping Policy</a></li>
              <li><a href="policies.html#terms">Term Of Service</a></li>
            </ul>
          </div>

          <div>
            <h6 class="footer-col__title">Subscribe to our emails</h6>
            <p class="footer-newsletter__sub">Join our email list for exclusive offers and the latest news</p>
            <form class="footer-newsletter__form" id="footer-newsletter-form">
              <input type="email" class="footer-newsletter__input" placeholder="name@example.com" required aria-label="Email address" />
              <button type="submit" class="footer-newsletter__btn">Sign up</button>
            </form>
          </div>
        </div>
      </footer>
    `;
  }

  if (!document.getElementById('global-overlays')) {
    const overlays = document.createElement('div');
    overlays.id = 'global-overlays';
    overlays.innerHTML = `
      <div class="backdrop" id="global-backdrop"></div>

      <div class="search-modal" id="search-modal" role="dialog" aria-modal="true" aria-label="Search store">
        <div class="search-modal__inner">
          <div class="search-modal__bar">
            <div class="search-modal__input-wrap">
              ${ESELIC_SVGS.search}
              <input type="search" class="search-modal__input" id="live-search-input" placeholder="Search..." autocomplete="off" />
            </div>
            <button type="button" class="search-modal__close" id="close-search-btn" aria-label="Close search">&times;</button>
          </div>
          <div class="search-results" id="live-search-results"></div>
        </div>
      </div>

      <aside class="cart-drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping cart">
        <div class="cart-drawer__header">
          <h3 class="cart-drawer__title">Your shopping cart (<span id="drawer-cart-count">0</span>)</h3>
          <button type="button" class="cart-drawer__close" id="close-cart-btn" aria-label="Close cart">&times;</button>
        </div>
        <div class="cart-drawer__body" id="cart-drawer-body"></div>
        <div class="cart-drawer__footer" id="cart-drawer-footer" style="display:none;">
          <div class="cart-summary-row">
            <span id="cart-subtotal-label">Subtotal (0 item(s))</span>
            <span id="cart-subtotal-val" style="font-weight:500;">$0.00</span>
          </div>
          <p class="cart-summary-note">Shipping and taxes calculated at checkout.</p>
          <div class="cart-summary-total">
            <span>Total</span>
            <span id="cart-total-val">$0.00</span>
          </div>
          <a href="checkout.html" class="cart-checkout-cta" id="cart-checkout-btn">Proceed to Checkout</a>
          <div class="cart-trust-strip">
            <span>${ESELIC_SVGS.trustShipping} Worldwide shipping</span>
            <span>${ESELIC_SVGS.trustReturns} Easy Returns</span>
            <span>${ESELIC_SVGS.trustSupport} Order Support</span>
          </div>
        </div>
      </aside>

      <aside class="mobile-drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu">
        <div class="mobile-drawer__header">
          <a href="index.html" class="header-logo" style="height:40px;">
            ${buildImgTag(ESELIC_ASSETS.logo, 'EseLic')}
          </a>
          <button type="button" class="cart-drawer__close" id="close-mobile-nav" aria-label="Close menu">&times;</button>
        </div>
        <nav class="mobile-drawer__nav">
          <a href="index.html" class="mobile-drawer__link ${activeNav === 'home' ? 'is-active' : ''}">Home</a>
          <a href="catalog.html" class="mobile-drawer__link ${activeNav === 'catalog' ? 'is-active' : ''}">Catalog</a>
          <a href="contact.html" class="mobile-drawer__link ${activeNav === 'contact' ? 'is-active' : ''}">Contact</a>
          <a href="order-tracking.html" class="mobile-drawer__link">Order Tracking</a>
        </nav>
        <div class="mobile-drawer__footer">
          ${currencyWidgetHtml}
        </div>
      </aside>
    `;
    document.body.appendChild(overlays);
  }

  bindChromeEvents();
  renderCartUI();
}

function closeAllOverlays() {
  document.getElementById('global-backdrop')?.classList.remove('is-open');
  document.getElementById('search-modal')?.classList.remove('is-open');
  document.getElementById('cart-drawer')?.classList.remove('is-open');
  document.getElementById('mobile-drawer')?.classList.remove('is-open');
  document.body.style.overflow = '';
}

function openSearchModal() {
  closeAllOverlays();
  document.getElementById('global-backdrop')?.classList.add('is-open');
  document.getElementById('search-modal')?.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  const input = document.getElementById('live-search-input');
  if (input) {
    renderSearchResults(input.value);
    setTimeout(() => input.focus(), 120);
  }
}

function openCartDrawer() {
  closeAllOverlays();
  document.getElementById('global-backdrop')?.classList.add('is-open');
  document.getElementById('cart-drawer')?.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  renderCartUI();
}

function openMobileDrawer() {
  closeAllOverlays();
  document.getElementById('global-backdrop')?.classList.add('is-open');
  document.getElementById('mobile-drawer')?.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function renderSearchResults(query) {
  const resultsEl = document.getElementById('live-search-results');
  if (!resultsEl) return;
  const q = (query || '').trim().toLowerCase();
  const matches = q
    ? ALL_PRODUCTS.filter((p) => p.title.toLowerCase().includes(q))
    : BEST_SELLERS.slice(0, 5);

  if (!matches.length) {
    resultsEl.innerHTML = `<p style="padding:16px;text-align:center;color:#828282;font-size:14px;">No products found for "${query}".</p>`;
    return;
  }

  resultsEl.innerHTML = matches
    .slice(0, 8)
    .map(
      (p) => `
      <a href="product.html?slug=${p.slug}" class="search-result-item">
        ${buildImgTag(p.images[0], p.title)}
        <div>
          <div class="search-result-item__title">${p.title}</div>
          <div class="search-result-item__price">${formatPriceRange(p.price, p.priceMax)}</div>
        </div>
      </a>
    `
    )
    .join('');
}

function renderCartUI() {
  const totalCount = StoreState.cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById('header-cart-badge');
  const drawerCount = document.getElementById('drawer-cart-count');
  if (badge) badge.textContent = totalCount;
  if (drawerCount) drawerCount.textContent = totalCount;

  const body = document.getElementById('cart-drawer-body');
  const footer = document.getElementById('cart-drawer-footer');
  const subtotalEl = document.getElementById('cart-subtotal-val');
  const subtotalLabelEl = document.getElementById('cart-subtotal-label');
  const totalEl = document.getElementById('cart-total-val');
  if (!body || !footer) return;

  if (StoreState.cart.length === 0) {
    footer.style.display = 'none';
    body.innerHTML = `
      <div class="cart-empty">
        <svg class="cart-empty__illustration" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="36" fill="#F4F2F1"/>
          <path d="M24 28h32l-3 26H27l-3-26z" stroke="#78866B" stroke-width="2.6" stroke-linejoin="round" fill="#FFFFFF"/>
          <path d="M32 28v-4a8 8 0 0 1 16 0v4" stroke="#456824" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M35 40h10" stroke="#BABCC4" stroke-width="2.4" stroke-linecap="round"/>
        </svg>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven’t made your menu yet</p>
        <button type="button" class="btn-black" id="continue-shopping-btn">Continue shopping</button>
      </div>
    `;
    document.getElementById('continue-shopping-btn')?.addEventListener('click', closeAllOverlays);
    return;
  }

  const subtotal = StoreState.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  footer.style.display = 'block';
  if (subtotalLabelEl) subtotalLabelEl.textContent = `Subtotal (${totalCount} item(s))`;
  if (subtotalEl) subtotalEl.textContent = formatMoney(subtotal);
  if (totalEl) totalEl.textContent = formatMoney(subtotal);

  body.innerHTML = `
    <div class="cart-items">
      ${StoreState.cart
        .map((item, idx) => {
          const comparePriceHtml =
            item.compareAt && item.compareAt > item.price
              ? `<span class="cart-item__compare">${formatMoney(item.compareAt * item.qty)}</span>`
              : '';
          return `
            <div class="cart-item cart-item--eselic">
              <div class="cart-item__thumb-wrap">
                ${buildImgTag(item.image, item.title)}
                <span class="cart-item__qty-pill">${item.qty}</span>
              </div>
              <div class="cart-item__info">
                <a href="product.html?slug=${item.slug}" class="cart-item__title">${item.title}</a>
                <div class="cart-item__variant">${item.variant}</div>
                <div class="cart-item__qty">
                  <button type="button" data-cart-dec="${idx}" aria-label="Decrease" ${item.qty <= 1 ? 'disabled' : ''}>−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-inc="${idx}" aria-label="Increase">+</button>
                </div>
              </div>
              <div class="cart-item__right">
                <div class="cart-item__prices">
                  ${comparePriceHtml}
                  <span class="cart-item__price">${formatMoney(item.price * item.qty)}</span>
                </div>
                <button type="button" class="cart-item__trash" data-cart-remove="${idx}" aria-label="Remove item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                    <path d="M10 11v6"/><path d="M14 11v6"/>
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                  </svg>
                </button>
              </div>
            </div>
          `;
        })
        .join('')}
    </div>
  `;

  body.querySelectorAll('[data-cart-dec]').forEach((btn) =>
    btn.addEventListener('click', () => updateCartQty(Number(btn.dataset.cartDec), -1))
  );
  body.querySelectorAll('[data-cart-inc]').forEach((btn) =>
    btn.addEventListener('click', () => updateCartQty(Number(btn.dataset.cartInc), 1))
  );
  body.querySelectorAll('[data-cart-remove]').forEach((btn) =>
    btn.addEventListener('click', () => removeCartItem(Number(btn.dataset.cartRemove)))
  );
}

function updateAllCurrencyUI() {
  const cur = getCurrency();
  document.querySelectorAll('[data-currency-dropdown]').forEach((dd) => {
    const flagEl = dd.querySelector('[data-cur-flag]');
    const labelEl = dd.querySelector('[data-cur-label]');
    if (flagEl) flagEl.innerHTML = cur.flagSvg;
    if (labelEl) labelEl.textContent = cur.label;
    dd.querySelectorAll('.currency-option').forEach((opt) => {
      opt.classList.toggle('is-selected', opt.dataset.currency === cur.code);
    });
  });

  document.querySelectorAll('[data-usd]').forEach((el) => {
    const val = parseFloat(el.dataset.usd);
    const max = el.dataset.usdMax ? parseFloat(el.dataset.usdMax) : null;
    el.textContent = formatPriceRange(val, max);
  });

  renderCartUI();
}

function bindChromeEvents() {
  document.getElementById('open-search-btn')?.addEventListener('click', openSearchModal);
  document.getElementById('close-search-btn')?.addEventListener('click', closeAllOverlays);
  document.getElementById('open-cart-btn')?.addEventListener('click', openCartDrawer);
  document.getElementById('close-cart-btn')?.addEventListener('click', closeAllOverlays);
  document.getElementById('open-mobile-nav')?.addEventListener('click', openMobileDrawer);
  document.getElementById('close-mobile-nav')?.addEventListener('click', closeAllOverlays);
  document.getElementById('global-backdrop')?.addEventListener('click', closeAllOverlays);

  document.getElementById('live-search-input')?.addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  document.querySelectorAll('[data-currency-dropdown]').forEach((dd) => {
    const trigger = dd.querySelector('.currency-trigger');
    trigger?.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = dd.classList.contains('is-open');
      document.querySelectorAll('[data-currency-dropdown]').forEach((el) => el.classList.remove('is-open'));
      if (!wasOpen) dd.classList.add('is-open');
    });

    dd.querySelectorAll('.currency-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        setCurrency(opt.dataset.currency);
        dd.classList.remove('is-open');
        showToast(`Currency updated to ${opt.dataset.currency}`);
      });
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('[data-currency-dropdown]').forEach((el) => el.classList.remove('is-open'));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  document.getElementById('footer-newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input[type="email"]');
    if (input && input.value.trim()) {
      showToast('Thank you for subscribing to EseLic updates!');
      input.value = '';
    }
  });
}

function initScrollCarousel({ track, prevBtn, nextBtn, dotsContainer, itemSelector }) {
  if (!track) return;
  const items = Array.from(track.querySelectorAll(itemSelector));
  if (!items.length) return;

  const dots = dotsContainer ? Array.from(dotsContainer.querySelectorAll('button')) : [];

  function getStepWidth() {
    if (items.length >= 2) {
      return items[1].offsetLeft - items[0].offsetLeft;
    }
    return items[0].offsetWidth;
  }

  function updateActiveDot() {
    if (!dots.length) return;
    const step = getStepWidth() || 1;
    const idx = Math.round(track.scrollLeft / step);
    dots.forEach((d, i) => d.classList.toggle('is-active', i === Math.min(idx, dots.length - 1)));
  }

  prevBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const step = getStepWidth();
    if (track.scrollLeft <= 10) {
      track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: -step, behavior: 'smooth' });
    }
  });

  nextBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const step = getStepWidth();
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 12) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: step, behavior: 'smooth' });
    }
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const step = getStepWidth();
      track.scrollTo({ left: step * idx, behavior: 'smooth' });
    });
  });

  track.addEventListener('scroll', () => {
    window.requestAnimationFrame(updateActiveDot);
  });
}
