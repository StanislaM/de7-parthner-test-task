-- 1. Назви й ціни товарів, які є в продажу і коштують більше ніж 20, від найдорожчого.

SELECT ProductName, UnitPrice FROM Products
WHERE Discontinued = 0 AND UnitPrice > 20
ORDER BY UnitPrice DESC, ProductName;

-- 2. Назва товару і назва категорії для всіх товарів категорії Seafood.

SELECT Products.ProductName, Categories.CategoryName FROM Products
JOIN Categories ON Products.CategoryID = Categories.CategoryID
WHERE Categories.CategoryName = 'Seafood'
ORDER BY Products.ProductName;

-- 3. Назва товару, назва категорії, назва і країна постачальника для товарів, що потребують дозамовлення за правилом з розділу 3.

SELECT Products.ProductName, Categories.CategoryName, Suppliers.CompanyName, Suppliers.Country
FROM Products
LEFT JOIN Categories ON Products.CategoryID = Categories.CategoryID
LEFT JOIN Suppliers ON Products.SupplierID = Suppliers.SupplierID
WHERE Products.Discontinued = 0 AND Products.UnitsInStock <= Products.ReorderLevel
ORDER BY Products.ProductName;