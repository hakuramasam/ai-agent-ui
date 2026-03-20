// app/components/ResultCard.tsx

export default function ResultCard({ result }: any) {

  if (!result) return null;


  return (

    <div className="mt-6 p-4 border rounded">

      <h2 className="text-xl font-bold">Risk Score</h2>

      <p>{result.risk.risk_score}</p>


      <h3 className="mt-4 font-semibold">Issues</h3>

      <ul>

        {result.issues.map((i: string, idx: number) => (

          <li key={idx}>⚠️ {i}</li>

        ))}

      </ul>

    </div>

  );

}
