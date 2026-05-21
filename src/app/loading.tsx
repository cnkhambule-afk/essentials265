export default function Loading() {
  return (
    <div className="loading-screen">
      <div className="flower-loader" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, index) => (
          <span key={index} className="petal" />
        ))}
        <span className="flower-center" />
      </div>
      <p className="loading-text">Loading Seasone Essentials...</p>
    </div>
  );
}
