'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ChipsSequenceProps {
  className?: string
  width?: number
  height?: number
  trigger?: string
  start?: string
  end?: string
  scrub?: boolean | number
  loop?: boolean
  duration?: number
}

export default function ChipsSequence({
  className = '',
  width = 800,
  height = 600,
  trigger,
  start = 'top center',
  end = 'bottom center',
  scrub = true,
  loop = false,
  duration = 2
}: ChipsSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [imagesLoaded, setImagesLoaded] = useState(false)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const frameIndexRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const images: HTMLImageElement[] = []
    const totalFrames = 44
    let loadedCount = 0

    const loadImages = () => {
      for (let i = 0; i < totalFrames; i++) {
        const img = new Image()
        img.src = `/chips/${i.toString().padStart(3, '0')}.png`
        
        img.onload = () => {
          loadedCount++
          if (loadedCount === totalFrames) {
            setImagesLoaded(true)
            drawFrame(0)
          }
        }
        
        images.push(img)
      }
    }

    const drawFrame = (frameIndex: number) => {
      const img = images[frameIndex]
      if (img && img.complete) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      }
    }

    const updateFrame = () => {
      drawFrame(frameIndexRef.current)
    }

    imagesRef.current = images
    loadImages()

    let animation: gsap.core.Timeline

    if (loop) {
      // Loop animation
      animation = gsap.timeline({ repeat: -1 })
      animation.to(frameIndexRef, {
        current: totalFrames - 1,
        duration,
        ease: "none",
        onUpdate: () => {
          updateFrame()
        }
      })
    } else {
      // Scroll-triggered animation
      const animationTrigger = trigger || canvas
      animation = gsap.timeline({
        scrollTrigger: {
          trigger: animationTrigger,
          start,
          end,
          scrub,
          onUpdate: (self) => {
            const progress = self.progress
            const frameIndex = Math.floor(progress * (totalFrames - 1))
            frameIndexRef.current = frameIndex
            updateFrame()
          }
        }
      })
    }

    return () => {
      if (animation) animation.kill()
      ScrollTrigger.getAll().forEach(st => st.kill())
    }
  }, [trigger, start, end, scrub, loop, duration])

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className={`${className} ${!imagesLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500 aspect-square object-cover`}
      style={{ width, height }}
    />
  )
}