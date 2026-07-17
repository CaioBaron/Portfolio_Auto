export const fetchHygraphQuery = async <T>(
  query: string,
  revalidate?: number
): Promise<T> => {
  if (!process.env.HYGRAPH_URL) {
    return null as T;
  }

  try {
    const response = await fetch(process.env.HYGRAPH_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.HYGRAPH_TOKEN}`,
      },
      next: {
        revalidate,
      },
      body: JSON.stringify({
        query,
      }),
    });

    const { data } = await response.json();
    return data;
  } catch (error) {
    console.error("Falha ao consultar Hygraph:", error);
    return null as T;
  }
};
