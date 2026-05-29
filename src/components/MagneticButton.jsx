import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * MagneticButton — a button/link that gently follows the cursor (magnetic
 * physics) and lifts toward it. Works as either an <a> or <button>.
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  className = '',
  strength = 0.35,
  ...rest
}) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - (rect.left + rect.width / 2)
    const y = e.clientY - (rect.top + rect.height / 2)
    setPos({ x: x * strength, y: y * strength })
  }

  const reset = () => setPos({ x: 0, y: 0 })

  const Tag = href ? motion.a : motion.button

  return (
    <Tag
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, mass: 0.5 }}
      whileTap={{ scale: 0.95 }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  )
}
