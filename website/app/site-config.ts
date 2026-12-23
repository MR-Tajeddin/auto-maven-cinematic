// Public configuration only. Never put credentials or API secrets here.
export const siteConfig = {
 origin: "https://www.automaven.ca",
 googleAnalyticsId: "G-8NBP6F1ZL3",
 googleSearchConsoleVerification: "",
};

 // Central location data: the repair shop is the only vehicle intake location.
export const repairShop = {
 street: "582 Rivermede Rd",
 city: "Vaughan",
 region: "ON",
 postalCode: "L4K 2H5",
 country: "Canada",
 fullAddress: "582 Rivermede Rd, Vaughan, ON L4K 2H5, Canada",
};
export const corporateOffice = {
 street: "1639 Bayview Avenue",
 city: "East York",
 region: "ON",
 postalCode: "M4G 3B5",
 country: "Canada",
 fullAddress: "1639 Bayview Avenue, East York, ON M4G 3B5, Canada",
};
export const repairShopMapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(repairShop.fullAddress);
export const repairShopDirectionsUrl = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(repairShop.fullAddress);
