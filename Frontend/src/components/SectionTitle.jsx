const SectionTitle = ({ icon, title, subtitle, action }) => (
  <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
    <div>
      <h2 style={{
        fontFamily: '"Playfair Display", serif',
        fontSize: '1.6rem', fontWeight: 700,
        background: 'linear-gradient(135deg, #FFD700, #FFB347, #FF6B6B)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        display: 'flex', alignItems: 'center', gap: 8
      }}>
        <span>{icon}</span> {title}
      </h2>
      {subtitle && <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem', marginTop: 3 }}>{subtitle}</p>}
    </div>
    {action}
  </div>
);

export default SectionTitle;