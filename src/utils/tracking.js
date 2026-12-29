const GOOGLE_ADS_CONVERSION_SEND_TO = "AW-18650594496/7jbiCP3j9dMdEMD5pb1F";

/**
 * Fires the Google Ads conversion event on completed conversion actions
 * (e.g. lead submission, contact submission, or order confirmation).
 */
export function trackGoogleConversion({ value = 1.0, currency = "INR", transactionId } = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const payload = {
    send_to: GOOGLE_ADS_CONVERSION_SEND_TO,
    value,
    currency,
  };
  if (transactionId) {
    payload.transaction_id = transactionId;
  }
  window.gtag("event", "conversion", payload);
}
