let products = [
  { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
  { id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phụ kiện", inStock: true },
  { id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
  { id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Màn hình", inStock: true },
  { id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true }
];


  function getAvailable(products) {

    let result = products
      .filter(p => p.inStock === true)
      .sort((a, b) => b.price - a.price);

  return result;
}

  function getAccessories(products) {

    let result = products
      .filter(p => p.category === "Phụ kiện")
      .map(p => p.name);

  return result;
}

  function getTotal(products) {
    
    let results = products
      .filter(p => p.inStock === true)
      .reduce((sum, p) => sum + p.price, 0);

  return results;
}
console.log(getAvailable(products));

console.log(getAccessory(products));

console.log(getTotal(products));