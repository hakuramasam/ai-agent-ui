// app/components/ScanForm.tsx

"use client";


import { useState } from "react";


export default function ScanForm({ onScan }: any) {

  const [address, setAddress] = useState("");


  return (

    <div className="flex gap-2">

      <input

        value={address}

        onChange={(e) => setAddress(e.target.value)}

        placeholder="0x..."

        className="border p-2 rounded w-full"

      />

      <button

        onClick={() => onScan(address)}

        className="bg-black text-white px-4 rounded"

      >

        Scan

      </button>

    </div>

  );

}
