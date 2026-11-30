/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 */
var Cashier = function(n, discount, products, prices) {
    this.n = n;
    this.discount = discount;
    this.price = new Map(products.map((id, i) => [id, prices[i]]));
    this.customers = 0;
};
/** 
 * @param {number[]} product 
 * @param {number[]} amount
 * @return {number}
 */
Cashier.prototype.getBill = function(product, amount) {
    this.customers++;
    const bill = product.reduce((sum, id, j) => sum + this.price.get(id) * amount[j], 0);
    if (this.customers % this.n === 0) return bill * (100 - this.discount) / 100;
    return bill;
};

/** 
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */