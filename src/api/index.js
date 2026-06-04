export async function searchSkills(text) {
  const responce = await fetch(`http://localhost:7075/api/search?q=${text}`);
  if (!responce.ok) {
    throw new Error(responce.statusText);
  };

  return await responce.json();
};
