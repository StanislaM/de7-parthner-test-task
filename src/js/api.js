const API_ENDPOINT = "https://services.odata.org/V4/Northwind/Northwind.svc";

export async function fetchData() {
  // throw new Error("Something went wrong");
  let url = `${API_ENDPOINT}/Products?$select=ProductID,ProductName,QuantityPerUnit,UnitPrice,UnitsInStock,Discontinued&$expand=Category($select=CategoryName),Supplier($select=CompanyName)`;
  const rows = [];

  while (true) {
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
        Discontinued: product.Discontinued,
        CategoryName: product.Category?.CategoryName ?? null,
        SupplierName: product.Supplier?.CompanyName ?? null,
      });
    }

    console.log(data);

    if (data["@odata.nextLink"] === undefined) {
      break;
    }
    url = `${API_ENDPOINT}/${data["@odata.nextLink"]}`;
    console.log(url);
  }

  return rows;
}
