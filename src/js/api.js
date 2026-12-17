const API_ENDPOINT = "https://services.odata.org/V4/Northwind/Northwind.svc";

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
      rows.push({
        ProductID: product.ProductID,
        ProductName: product.ProductName,
        QuantityPerUnit: product.QuantityPerUnit,
        UnitPrice: product.UnitPrice,
        UnitsInStock: product.UnitsInStock,
        ReorderLevel: product.ReorderLevel,
        Discontinued: product.Discontinued,
        CategoryName: product.Category?.CategoryName ?? null,
        SupplierName: product.Supplier?.CompanyName ?? null,
        Country: product.Supplier?.Country ?? null,
      });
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

    console.log(data);

    hasMore = data["@odata.nextLink"];
    url = `${API_ENDPOINT}/${data["@odata.nextLink"]}`;
  }

  return rows;
}
