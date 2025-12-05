
export const AD_URL = "https://www.effectivegatecpm.com/xew6v0ak7?key=69a2d4c6e2bb003d421f3c39c5e72c7a";

export const openAd = () => {
  if (typeof window !== 'undefined') {
    // Open in a new tab/window to ensure the ad is seen
    window.open(AD_URL, '_blank');
  }
};