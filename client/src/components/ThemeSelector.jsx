function SegmentedControl({ label, value, options, onChange }) {
  return (
    <div className="control-group">
      <div className="control-label-row"><span className="control-label">{label}</span></div>
      <div className="segmented-control" role="group" aria-label={label}>
        {options.map((option) => (
          <button
            type="button"
            key={option.value}
            className={value === option.value ? 'selected' : ''}
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function ThemeSelector({
  style, setStyle, styles,
  palette, setPalette, palettes,
  mode, setMode,
  accentMode, setAccentMode,
  customAccent, setCustomAccent,
  customHex, setCustomHex,
  font, setFont,
  radius, setRadius,
  density, setDensity,
  sidebar, setSidebar,
}) {
  return (
    <div className="theme-controls">
      <section className="control-section" aria-labelledby="style-label">
        <div className="control-label-row"><span className="control-label" id="style-label">Design style</span><button type="button" className="tiny-help" aria-label="About design styles" title="Styles change shapes, elevation, and surface treatment—not the underlying screens.">i</button></div>
        <div className="style-grid">
          {styles.map((item) => (
            <button type="button" className={`style-choice ${style === item.id ? 'chosen' : ''}`} key={item.id} onClick={() => setStyle(item.id)} aria-pressed={style === item.id}>
              <span className="style-mark" aria-hidden="true">{item.mark}</span>
              <span className="style-copy"><strong>{item.label}</strong><small>{item.note}</small></span>
              <span className="radio-indicator" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      <section className="control-section" aria-labelledby="colors-label">
        <div className="control-label-row"><span className="control-label" id="colors-label">Color palette</span><span className="control-hint">4 presets + custom</span></div>
        <div className="palette-grid" role="group" aria-label="Color palette presets">
          {palettes.map((item) => (
            <button key={item.id} type="button" className={`palette-choice ${palette === item.id ? 'chosen' : ''}`} onClick={() => { setPalette(item.id); setAccentMode('unified') }} aria-label={`${item.label} palette`} aria-pressed={palette === item.id}>
              <span className="palette-swatch" style={{ backgroundColor: item.color }} /><span>{item.label}</span>
            </button>
          ))}
          <label className={`palette-choice custom-palette ${accentMode === 'custom' ? 'chosen' : ''}`}>
            <input aria-label="Choose a custom accent color" type="color" value={customAccent} onChange={(event) => { setCustomAccent(event.target.value); setCustomHex(event.target.value); setAccentMode('custom') }} />
            <span>Custom</span>
          </label>
        </div>
      </section>

      <section className="control-section">
        <SegmentedControl
          label="Accent strategy"
          value={accentMode}
          onChange={setAccentMode}
          options={[
            { value: 'business', label: 'Per business' },
            { value: 'unified', label: 'One brand' },
          ]}
        />
        <p className="helper-text">{accentMode === 'business' ? 'Each business uses its own placeholder accent.' : accentMode === 'unified' ? 'One selected color is shared across all businesses.' : 'The custom color applies to this session’s preview.'}</p>
        {accentMode === 'custom' && (
          <label className="custom-color-row"><span>Custom accent</span><span className="hex-input"><input aria-label="Custom accent hex value" value={customHex.toUpperCase()} onChange={(event) => { const next = event.target.value; setCustomHex(next); if (/^#[0-9A-Fa-f]{6}$/.test(next)) { setCustomAccent(next); setAccentMode('custom') } }} maxLength="7" /><span className="color-dot" style={{ backgroundColor: customAccent }} /></span></label>
        )}
      </section>

      <section className="control-section compact-section">
        <SegmentedControl label="Appearance" value={mode} onChange={setMode} options={[{ value: 'light', label: '☼ Light' }, { value: 'dark', label: '◐ Dark' }]} />
      </section>

      <section className="control-section settings-grid">
        <label className="select-control"><span>Typography</span><select value={font} onChange={(event) => setFont(event.target.value)}><option value="modern">Modern sans</option><option value="editorial">Editorial</option><option value="mono">Technical</option></select></label>
        <label className="select-control"><span>Corner radius</span><select value={radius} onChange={(event) => setRadius(event.target.value)}><option value="soft">Soft · 12px</option><option value="round">Rounded · 20px</option><option value="square">Square · 2px</option></select></label>
        <label className="select-control"><span>Density</span><select value={density} onChange={(event) => setDensity(event.target.value)}><option value="comfortable">Comfortable</option><option value="compact">Compact</option></select></label>
        <label className="select-control"><span>Sidebar</span><select value={sidebar} onChange={(event) => setSidebar(event.target.value)}><option value="expanded">Expanded</option><option value="compact">Compact</option></select></label>
      </section>
    </div>
  )
}
