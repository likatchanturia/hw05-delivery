// delivery.js - ითვლის მიტანის საფასურს შეკვეთის ჯამის, მანძილის და წევრობის მიხედვით
// წესები: უფასოა წევრებისთვის ან 50-დან ზემოთ შეკვეთაზე, სხვა შემთხვევაში 3 + 0.5 თითო კმ-ზე

// data
const orderTotal = 38;
const distanceKm = 8;
const isMember = false;

// calculation
let deliveryFee = 0;
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else {
  deliveryFee = 3 + distanceKm * 0.5; // ცოტა მარტივად დავთვალე
}

// decision
let isFree = false;
if (deliveryFee === 0) {
  isFree = true;
}

// result
const statusText = isFree ? "უფასო მიტანა" : "ფასიანი მიტანა";
console.log(`შეკვეთის ჯამი: ${orderTotal}, მანძილი: ${distanceKm} კმ, ${statusText}, საფასური: ${deliveryFee}`);