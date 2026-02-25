const LoadingShimmer = ({ count = 6, type = 'card' }) => {
  if (type === 'hero') return (
    <div style={{
      height: 480, borderRadius: 24,
      background: 'linear-gradient(90deg, rgba(255,69,180,0.08) 25%, rgba(255,105,180,0.15) 50%, rgba(255,69,180,0.08) 75%)',
      backgroundSize: '1000px 100%',
      animation: 'shimmer 2s infinite linear',
    }} />
  );

  return (
    <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto' }}>
      {Array(count).fill(0).map((_, i) => (
        <div key={i} style={{
          width: 200, flexShrink: 0, borderRadius: 16, overflow: 'hidden',
          border: '1px solid rgba(255,105,180,0.1)',
        }}>
          <div style={{
            height: 270,
            background: 'linear-gradient(90deg, rgba(255,69,180,0.06) 25%, rgba(255,105,180,0.12) 50%, rgba(255,69,180,0.06) 75%)',
            backgroundSize: '1000px 100%',
            animation: `shimmer 2s ${i * 0.1}s infinite linear`,
          }} />
          <div style={{ padding: '10px 12px' }}>
            <div style={{ height: 14, borderRadius: 4, marginBottom: 6, width: '80%', background: 'rgba(255,105,180,0.1)', animation: 'shimmer 2s infinite linear' }} />
            <div style={{ height: 10, borderRadius: 4, width: '60%', background: 'rgba(255,105,180,0.07)', animation: 'shimmer 2s 0.1s infinite linear' }} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingShimmer;