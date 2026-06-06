export default function ResultsDisplay({ result }) {
  if (!result) return <p>No data yet</p>;

  const extracted = result.extracted || {};

  return (
    <div>
      <h2>📊 Results</h2>

      {Object.keys(extracted).length === 0 ? (
        <p>No fields extracted</p>
      ) : (
        Object.entries(extracted).map(([key, value]) => (
          <p key={key}>
            <strong>{key}:</strong> {value}
          </p>
        ))
      )}
    </div>
  );
}