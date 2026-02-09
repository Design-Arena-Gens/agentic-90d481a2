'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [selectedHand, setSelectedHand] = useState(null)
  const [selectedLines, setSelectedLines] = useState([])
  const [reading, setReading] = useState(null)
  const [showResult, setShowResult] = useState(false)

  const palmLines = [
    { id: 'heart', name: 'Линия сердца', description: 'Эмоции, любовь, отношения' },
    { id: 'head', name: 'Линия головы', description: 'Интеллект, мышление, логика' },
    { id: 'life', name: 'Линия жизни', description: 'Здоровье, жизненная энергия' },
    { id: 'fate', name: 'Линия судьбы', description: 'Карьера, жизненный путь' },
    { id: 'sun', name: 'Линия солнца', description: 'Успех, талант, счастье' },
    { id: 'mercury', name: 'Линия Меркурия', description: 'Коммуникация, бизнес' }
  ]

  const readings = {
    heart: [
      'Ваша линия сердца указывает на глубокую эмоциональность и способность к искренней любви.',
      'Вы человек страстный, готовый на многое ради близких людей.',
      'В отношениях вы цените честность и преданность превыше всего.'
    ],
    head: [
      'Ваша линия головы говорит о развитом интеллекте и аналитическом мышлении.',
      'Вы склонны к глубоким размышлениям и принимаете взвешенные решения.',
      'Ваш ум острый, но иногда вы склонны к излишним сомнениям.'
    ],
    life: [
      'Линия жизни показывает крепкое здоровье и жизненную энергию.',
      'Вас ждет долгая и насыщенная событиями жизнь.',
      'У вас сильная жизненная сила и способность преодолевать трудности.'
    ],
    fate: [
      'Линия судьбы предсказывает значительные достижения в карьере.',
      'Ваш путь будет полон возможностей, но потребует целеустремленности.',
      'Судьба готовит вам встречи с влиятельными людьми.'
    ],
    sun: [
      'Линия солнца сулит признание и успех в творческих начинаниях.',
      'Вы обладаете природным обаянием и способностью вдохновлять других.',
      'Слава и материальное благополучие придут к вам со временем.'
    ],
    mercury: [
      'Линия Меркурия указывает на выдающиеся коммуникативные способности.',
      'Вы прирожденный торговец или переговорщик.',
      'Финансовая удача будет сопровождать ваши деловые начинания.'
    ]
  }

  const handleLineToggle = (lineId) => {
    if (selectedLines.includes(lineId)) {
      setSelectedLines(selectedLines.filter(id => id !== lineId))
    } else {
      setSelectedLines([...selectedLines, lineId])
    }
  }

  const generateReading = () => {
    if (selectedLines.length === 0) {
      alert('Пожалуйста, выберите хотя бы одну линию для анализа')
      return
    }

    const fullReading = {
      hand: selectedHand === 'left' ? 'левой' : 'правой',
      interpretations: selectedLines.map(lineId => {
        const line = palmLines.find(l => l.id === lineId)
        const interpretations = readings[lineId]
        return {
          line: line.name,
          text: interpretations[Math.floor(Math.random() * interpretations.length)]
        }
      }),
      summary: generateSummary()
    }

    setReading(fullReading)
    setShowResult(true)
  }

  const generateSummary = () => {
    const summaries = [
      'Звезды благоволят вам в ближайшем будущем. Доверяйте своей интуиции.',
      'Перед вами открываются новые горизонты. Не бойтесь перемен.',
      'Ваша внутренняя сила поможет преодолеть любые препятствия.',
      'Гармония и баланс - вот ключ к вашему успеху.',
      'Прислушайтесь к своему сердцу, оно укажет правильный путь.'
    ]
    return summaries[Math.floor(Math.random() * summaries.length)]
  }

  const reset = () => {
    setSelectedHand(null)
    setSelectedLines([])
    setReading(null)
    setShowResult(false)
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>🔮 Гадание по руке</h1>
        <p className={styles.subtitle}>Откройте тайны своей судьбы через древнее искусство хиромантии</p>

        {!showResult ? (
          <>
            <div className={styles.section}>
              <h2>Шаг 1: Выберите руку</h2>
              <div className={styles.handSelection}>
                <button
                  className={`${styles.handButton} ${selectedHand === 'left' ? styles.selected : ''}`}
                  onClick={() => setSelectedHand('left')}
                >
                  <span className={styles.handEmoji}>🤚</span>
                  <span>Левая рука</span>
                  <small>Врожденные качества</small>
                </button>
                <button
                  className={`${styles.handButton} ${selectedHand === 'right' ? styles.selected : ''}`}
                  onClick={() => setSelectedHand('right')}
                >
                  <span className={styles.handEmoji}>✋</span>
                  <span>Правая рука</span>
                  <small>Приобретенные качества</small>
                </button>
              </div>
            </div>

            {selectedHand && (
              <div className={styles.section}>
                <h2>Шаг 2: Выберите линии для анализа</h2>
                <div className={styles.linesGrid}>
                  {palmLines.map(line => (
                    <button
                      key={line.id}
                      className={`${styles.lineButton} ${selectedLines.includes(line.id) ? styles.selected : ''}`}
                      onClick={() => handleLineToggle(line.id)}
                    >
                      <strong>{line.name}</strong>
                      <small>{line.description}</small>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedHand && selectedLines.length > 0 && (
              <button className={styles.readButton} onClick={generateReading}>
                ✨ Узнать судьбу
              </button>
            )}
          </>
        ) : (
          <div className={styles.result}>
            <h2>Ваше предсказание</h2>
            <p className={styles.handType}>
              Анализ {reading.hand} руки
            </p>

            <div className={styles.interpretations}>
              {reading.interpretations.map((interp, index) => (
                <div key={index} className={styles.interpretation}>
                  <h3>{interp.line}</h3>
                  <p>{interp.text}</p>
                </div>
              ))}
            </div>

            <div className={styles.summary}>
              <h3>Общее предсказание</h3>
              <p>{reading.summary}</p>
            </div>

            <button className={styles.resetButton} onClick={reset}>
              🔄 Новое гадание
            </button>
          </div>
        )}

        <div className={styles.palmDiagram}>
          <svg viewBox="0 0 200 250" className={styles.palmSvg}>
            <ellipse cx="100" cy="140" rx="70" ry="95" fill="#f5e6d3" stroke="#8b6f47" strokeWidth="2"/>

            <rect x="80" y="15" width="15" height="50" rx="7" fill="#f5e6d3" stroke="#8b6f47" strokeWidth="2"/>
            <rect x="100" y="5" width="15" height="60" rx="7" fill="#f5e6d3" stroke="#8b6f47" strokeWidth="2"/>
            <rect x="120" y="10" width="15" height="55" rx="7" fill="#f5e6d3" stroke="#8b6f47" strokeWidth="2"/>
            <rect x="140" y="20" width="15" height="45" rx="7" fill="#f5e6d3" stroke="#8b6f47" strokeWidth="2"/>
            <ellipse cx="52" cy="120" rx="18" ry="35" fill="#f5e6d3" stroke="#8b6f47" strokeWidth="2"/>

            <path d="M 45 90 Q 50 110 55 130" stroke="#c4956f" strokeWidth="2" fill="none" strokeLinecap="round"/>
            <path d="M 50 95 Q 70 100 90 105" stroke="#c4956f" strokeWidth="2" fill="none" strokeLinecap="round"/>
            <path d="M 40 120 Q 60 140 75 180" stroke="#c4956f" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <path d="M 100 80 Q 100 120 95 160" stroke="#c4956f" strokeWidth="2" fill="none" strokeLinecap="round"/>
            <path d="M 110 100 Q 115 130 118 160" stroke="#c4956f" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            <path d="M 125 110 Q 128 135 130 160" stroke="#c4956f" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
    </main>
  )
}
