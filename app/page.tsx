// app/page.tsx

"use client";


import { useState } from "react";

import ScanForm from "./components/ScanForm";

import ResultCard from "./components/ResultCard";

import { scanContract } from "./lib/api";


export default function Home() {

  const [result, setResult] = useState(null);


  async function handleScan(address: string) {

    const data = await scanContract(address);

    setResult(data);

  }


  return (

    <main className="p-10 max-w-xl mx-auto">

      <h1 className="text-2xl font-bold mb-4">

        AI Contract Scanner 🤖

      </h1>


      <ScanForm onScan={handleScan} />

      <ResultCard result={result} />

    </main>

  );

}
