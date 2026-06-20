import { useState } from 'react'
import styles from './SoundRadar.module.css'

const AXES = [
  { key: 'bass', label: 'Grave' },
  { key: 'mids', label: 'Médio' },
  { key: 'treble', label: 'Agudo' },
  { key: 'soundstage', label: 'Palco' },
  { key: 'detail', label: 'Detalhe' },
  { key: 'imaging', label: 'Imaging' },
]

const SIZE = 280
const CENTER = SIZE / 2
const MAX_R = 92

const angleFor = (i) => ((Math.PI / 180) * (-90 + i * 60))

const pointAt = (value, i) => {
  const angle = angleFor(i)
  const r = MAX_R * (value / 10)
  return {
    x: CENTER + r * Math.cos(angle),
    y: CENTER + r * Math.sin(angle),
  }
}

const ringPoints = (level) => {
  return AXES.map((_, i) => {
    const angle = angleFor(i)
    const r = MAX_R * (level / 10)
    return `${CENTER + r * Math.cos(angle)},${CENTER + r * Math.sin(angle)}`
  }).join(' ')
}

const polygonFor = (signature) => {
  return AXES.map((axis, i) => {
    const p = pointAt(signature[axis.key], i)
    return `${p.x},${p.y}`
  }).join(' ')
}

/**
 * SoundRadar — componente criativo autoral.
 * Visualiza a "assinatura sonora" de um ou dois IEMs em um gráfico radar
 * hexagonal feito em SVG puro. Responde a eventos de mouse: passar o cursor
 * sobre um eixo destaca a linha, o rótulo e exibe um tooltip comparativo.
 * Um botão alterna entre a visão "radar" e uma visão "barras", mudando
 * completamente a representação visual dos mesmos dados.
 */
const SoundRadar = ({ items }) => {
  const [hoveredAxis, setHoveredAxis] = useState(null)
  const [mode, setMode] = useState('radar')

  const toggleMode = () => {
    setMode((prev) => (prev === 'radar' ? 'bars' : 'radar'))
  }

  const activeAxisLabel = AXES.find((a) => a.key === hoveredAxis)?.label

  return (
    <div className={styles.wrapper}>
      <div className={styles.headerRow}>
        <div className={styles.legend}>
          {items.map((item) => (
            <span key={item.label} className={styles.legendItem}>
              <span className={styles.legendDot} style={{ background: item.color }} />
              {item.label}
            </span>
          ))}
        </div>
        <button className={styles.modeToggle} onClick={toggleMode}>
          {mode === 'radar' ? '📊 Ver em barras' : '🕸️ Ver radar'}
        </button>
      </div>

      {mode === 'radar' ? (
        <div className={styles.radarBox}>
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className={styles.svg}>
            {[2, 4, 6, 8, 10].map((level) => (
              <polygon key={level} points={ringPoints(level)} className={styles.gridRing} />
            ))}

            {AXES.map((axis, i) => {
              const outer = pointAt(10, i)
              return (
                <line
                  key={axis.key}
                  x1={CENTER}
                  y1={CENTER}
                  x2={outer.x}
                  y2={outer.y}
                  className={hoveredAxis === axis.key ? styles.axisLineActive : styles.axisLine}
                />
              )
            })}

            {items.map((item) => (
              <polygon
                key={item.label}
                points={polygonFor(item.signature)}
                style={{ '--item-color': item.color }}
                className={styles.dataPolygon}
              />
            ))}

            {AXES.map((axis, i) =>
              items.map((item) => {
                const p = pointAt(item.signature[axis.key], i)
                return (
                  <circle
                    key={`${item.label}-${axis.key}`}
                    cx={p.x}
                    cy={p.y}
                    r={hoveredAxis === axis.key ? 6 : 3.5}
                    fill={item.color}
                    className={styles.vertex}
                    onMouseEnter={() => setHoveredAxis(axis.key)}
                    onMouseLeave={() => setHoveredAxis(null)}
                  />
                )
              })
            )}

            {AXES.map((axis, i) => {
              const labelPoint = pointAt(12.6, i)
              return (
                <text
                  key={axis.key}
                  x={labelPoint.x}
                  y={labelPoint.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className={hoveredAxis === axis.key ? styles.axisLabelActive : styles.axisLabel}
                  onMouseEnter={() => setHoveredAxis(axis.key)}
                  onMouseLeave={() => setHoveredAxis(null)}
                >
                  {axis.label}
                </text>
              )
            })}
          </svg>

          <div className={styles.tooltip} style={{ opacity: hoveredAxis ? 1 : 0 }}>
            {hoveredAxis && (
              <>
                <strong className={styles.tooltipTitle}>{activeAxisLabel}</strong>
                {items.map((item) => (
                  <div key={item.label} className={styles.tooltipRow}>
                    <span className={styles.tooltipDot} style={{ background: item.color }} />
                    {item.label}: <b>{item.signature[hoveredAxis]}</b>/10
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      ) : (
        <div className={styles.barsBox}>
          {AXES.map((axis) => (
            <div key={axis.key} className={styles.barGroup}>
              <span className={styles.barGroupLabel}>{axis.label}</span>
              <div className={styles.barGroupRows}>
                {items.map((item) => (
                  <div key={item.label} className={styles.barRow}>
                    <span className={styles.barItemName} style={{ color: item.color }}>
                      {item.label}
                    </span>
                    <div className={styles.barTrack}>
                      <div
                        className={styles.barFill}
                        style={{
                          width: `${item.signature[axis.key] * 10}%`,
                          background: item.color,
                        }}
                      />
                    </div>
                    <span className={styles.barValue}>{item.signature[axis.key]}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SoundRadar
