export async function fetchUsers({ page = 1, per_page = 6 }) {
  const url = new URL("https://reqres.in/api/users");
  url.searchParams.set("page", page);
  url.searchParams.set("per_page", per_page);
  const res = await fetch(url.toString(), {
    headers: {
      "x-api-key": "reqres-free-v1",
    },
  });

  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}

export async function fetchUserById(id) {
  const res = await fetch(`https://reqres.in/api/users/${id}`, {
    headers: {
      "x-api-key": "reqres-free-v1",
    },
  });
  if (!res.ok) throw new Error("Failed to fetch user");
  return res.json();
}
