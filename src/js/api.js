const API_ENDPOINT = "https://services.odata.org/V4/Northwind/Northwind.svc";

export async function fetchData(entitySet) {
  // throw new Error("Something went wrong");
  let url = `${API_ENDPOINT}/${entitySet}`;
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

    rows.push(...data.value);
    console.log(data);

    if (data["@odata.nextLink"] === undefined) {
      break;
    }
    url = `${API_ENDPOINT}/${data["@odata.nextLink"]}`;
    console.log(url);
  }

  return rows;
}
