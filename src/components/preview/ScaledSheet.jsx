import { useEffect, useRef, useState } from 'react'
import ResumeSheet from '../templates/ResumeSheet'

const A4_WIDTH = 794 // 210mm in CSS pixels

/** Shows the real A4 sheet, scaled to fit whatever space it gets. */
export default function ScaledSheet({ resume, sheetRef, className = '' }) {
  const box = useRef(null)
  const paper = useRef(null)
  const [{ scale, height }, setFit] = useState({ scale: 0.5, height: 1123 })

  useEffect(() => {
    const update = () => {
      if (box.current.clientWidth) setFit({ scale: Math.min(1, box.current.clientWidth / A4_WIDTH), height: paper.current.offsetHeight })
    }
    const observer = new ResizeObserver(update)
    observer.observe(box.current)
    observer.observe(paper.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={box} className={`w-full ${className}`}>
      <div className="mx-auto overflow-hidden shadow-xl shadow-ink/10" style={{ width: A4_WIDTH * scale, height: height * scale }}>
        <div ref={paper} style={{ width: A4_WIDTH, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
          <ResumeSheet resume={resume} ref={sheetRef} />
        </div>
      </div>
    </div>
  )
}
