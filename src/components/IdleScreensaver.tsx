import { useEffect, useRef } from 'react'

const colors = ['#ff4d8d', '#ffd84d', '#60e6ca', '#6eb5ff', '#b77aff', '#ff794d']

export function IdleScreensaver() {
  const areaRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const area = areaRef.current
    const logo = logoRef.current
    if (!area || !logo) return

    let x = 28
    let y = 24
    let velocityX = 92
    let velocityY = 76
    let previousTime = performance.now()
    let animationFrame = 0
    let colorIndex = 0

    const animate = (time: number) => {
      const delta = Math.min((time - previousTime) / 1000, 0.04)
      previousTime = time
      const maxX = Math.max(0, area.clientWidth - logo.offsetWidth)
      const maxY = Math.max(0, area.clientHeight - logo.offsetHeight)
      x += velocityX * delta
      y += velocityY * delta

      if (x <= 0 || x >= maxX) {
        x = Math.max(0, Math.min(x, maxX))
        velocityX *= -1
        colorIndex = (colorIndex + 1) % colors.length
        logo.style.color = colors[colorIndex]
      }
      if (y <= 0 || y >= maxY) {
        y = Math.max(0, Math.min(y, maxY))
        velocityY *= -1
        colorIndex = (colorIndex + 1) % colors.length
        logo.style.color = colors[colorIndex]
      }

      logo.style.transform = `translate3d(${x}px, ${y}px, 0)`
      animationFrame = requestAnimationFrame(animate)
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [])

  return <div className="idle-screensaver" ref={areaRef} aria-label="Idle screensaver">
    <p>NO INPUT · MOVE TO RESUME</p>
    <div className="dvd-logo" ref={logoRef}>
      <strong>DVD</strong><span>VIDEO</span><i />
    </div>
  </div>
}
