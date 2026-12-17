export default class Product {
  constructor(
    productId,
    productName,
    quantityPerUnit,
    unitPrice,
    unitsInStock,
    reorderLevel,
    discontinued,
    categoryName,
    supplierName,
    country,
  ) {
    this.productId = productId;
    this.productName = productName;
    this.quantityPerUnit = quantityPerUnit;
    this.unitPrice = unitPrice;
    this.unitsInStock = unitsInStock;
    this.reorderLevel = reorderLevel;
    this.discontinued = discontinued;
    this.categoryName = categoryName;
    this.supplierName = supplierName;
    this.country = country;
    this.stockValue = unitPrice * unitsInStock;
  }

  needsReorder = () => {
    return !this.discontinued && this.unitsInStock <= this.reorderLevel;
  };
}
