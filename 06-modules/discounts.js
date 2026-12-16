// A NAMED export: imported with braces, by this exact name.
export function halfPrice(price) {
  return price / 2;
}

// A DEFAULT export: imported without braces, under any name.
const saleName = "Winter sale";
export default saleName;