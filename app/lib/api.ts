// app/lib/api.ts

export async function scanContract(address: string) {

  const res = await fetch(

    `${process.env.NEXT_PUBLIC_API_URL}/scan/${address}`

  );


  if (!res.ok) throw new Error("Scan failed");


  return res.json();

}
