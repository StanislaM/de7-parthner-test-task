import Product from "./models/product.js";

const API_ENDPOINT = "https://services.odata.org/V4/Northwind/Northwind.svc";

// Fields the table, filters and summary rely on must have the right type
function isValidProduct(product) {
  return (
    typeof product.ProductName === "string" &&
    typeof product.UnitPrice === "number" &&
    typeof product.UnitsInStock === "number" &&
    typeof product.ReorderLevel === "number" &&
    typeof product.Discontinued === "boolean"
  );
}

export async function fetchProducts() {
  let url = `${API_ENDPOINT}/Products?$select=ProductID,ProductName,QuantityPerUnit,UnitPrice,UnitsInStock,Discontinued,ReorderLevel&$expand=Category($select=CategoryName),Supplier($select=CompanyName,Country)`;
  const rows = [];

  let hasMore = true;

  while (hasMore) {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
      },
    });

    if (!res.ok) {
      throw new Error(`Error status: ${res.status}`);
    }

    const data = await res.json();

    for (const product of data.value) {
      // Skip broken rows instead of showing wrong numbers
      if (!isValidProduct(product)) {
        console.warn("Skipped invalid product:", product);
        continue;
      }

      rows.push(
        new Product(
          product.ProductID,
          product.ProductName,
          product.QuantityPerUnit,
          product.UnitPrice,
          product.UnitsInStock,
          product.ReorderLevel,
          product.Discontinued,
          // Text-only fields: a placeholder is safe here
          product.Category?.CategoryName ?? "—",
          product.Supplier?.CompanyName ?? "—",
          product.Supplier?.Country ?? "—",
        ),
      );
    }

    hasMore = data["@odata.nextLink"];
    url = `${API_ENDPOINT}/${data["@odata.nextLink"]}`;
  }

  return rows;
}

export async function fetchCategories() {
  let url = `${API_ENDPOINT}/Categories?$select=CategoryName`;
  const rows = [];

  let hasMore = true;

  while (hasMore) {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
      },
    });

    if (!res.ok) {
      throw new Error(`Error status: ${res.status}`);
    }

    const data = await res.json();

    rows.push(...data.value);

    hasMore = data["@odata.nextLink"];
    url = `${API_ENDPOINT}/${data["@odata.nextLink"]}`;
  }

  return rows;
}
