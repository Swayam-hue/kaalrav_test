"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

interface ScrambleScrollProps {
    text: string
    scrambleSpeed?: number
    maxIterations?: number
    sequential?: boolean
    revealDirection?: "start" | "end" | "center"
    useOriginalCharsOnly?: boolean
    characters?: string
    className?: string
    scrambledClassName?: string
    threshold?: number
}

const ScrambleScroll: React.FC<ScrambleScrollProps> = ({
    text,
    scrambleSpeed = 50,
    maxIterations = 10,
    useOriginalCharsOnly = false,
    characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+",
    className,
    scrambledClassName,
    sequential = false,
    revealDirection = "start",
    threshold = 0.3,
    ...props
}) => {
    const [displayText, setDisplayText] = useState(text)
    const [isInView, setIsInView] = useState(false)
    const [hasTriggered, setHasTriggered] = useState(false)
    const [isScrambling, setIsScrambling] = useState(false)
    const [revealedIndices, setRevealedIndices] = useState(new Set<number>())
    const ref = useRef<HTMLSpanElement>(null)

    // Initial scramble on mount
    useEffect(() => {
        const availableChars = useOriginalCharsOnly
            ? Array.from(new Set(text.split(""))).filter((char) => char !== " ")
            : characters.split("")

        const initShuffle = text.split("").map((char) => {
            if (char === " ") return " "
            return availableChars[Math.floor(Math.random() * availableChars.length)]
        }).join("")

        setDisplayText(initShuffle)
        setIsScrambling(true)
    }, [text, characters, useOriginalCharsOnly])

    // IntersectionObserver: trigger once when scrolled into view
    useEffect(() => {
        const el = ref.current
        if (!el) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasTriggered) {
                    setIsInView(true)
                    setHasTriggered(true)
                    observer.disconnect()
                }
            },
            { threshold }
        )

        observer.observe(el)
        return () => observer.disconnect()
    }, [hasTriggered, threshold])

    // Scramble animation logic (runs once when scrolled into view)
    useEffect(() => {
        let interval: NodeJS.Timeout
        let currentIteration = 0

        const getNextIndex = () => {
            const textLength = text.length
            switch (revealDirection) {
                case "start":
                    return revealedIndices.size
                case "end":
                    return textLength - 1 - revealedIndices.size
                case "center": {
                    const middle = Math.floor(textLength / 2)
                    const offset = Math.floor(revealedIndices.size / 2)
                    const nextIndex =
                        revealedIndices.size % 2 === 0
                            ? middle + offset
                            : middle - offset - 1

                    if (
                        nextIndex >= 0 &&
                        nextIndex < textLength &&
                        !revealedIndices.has(nextIndex)
                    ) {
                        return nextIndex
                    }

                    for (let i = 0; i < textLength; i++) {
                        if (!revealedIndices.has(i)) return i
                    }
                    return 0
                }
                default:
                    return revealedIndices.size
            }
        }

        const availableChars = useOriginalCharsOnly
            ? Array.from(new Set(text.split(""))).filter((char) => char !== " ")
            : characters.split("")

        const shuffleText = (text: string) => {
            if (useOriginalCharsOnly) {
                const positions = text.split("").map((char, i) => ({
                    char,
                    isSpace: char === " ",
                    index: i,
                    isRevealed: revealedIndices.has(i),
                }))

                const nonSpaceChars = positions
                    .filter((p) => !p.isSpace && !p.isRevealed)
                    .map((p) => p.char)

                for (let i = nonSpaceChars.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1))
                        ;[nonSpaceChars[i], nonSpaceChars[j]] = [
                            nonSpaceChars[j],
                            nonSpaceChars[i],
                        ]
                }

                let charIndex = 0
                return positions
                    .map((p) => {
                        if (p.isSpace) return " "
                        if (p.isRevealed) return text[p.index]
                        return nonSpaceChars[charIndex++]
                    })
                    .join("")
            } else {
                return text
                    .split("")
                    .map((char, i) => {
                        if (char === " ") return " "
                        if (revealedIndices.has(i)) return text[i]
                        return availableChars[
                            Math.floor(Math.random() * availableChars.length)
                        ]
                    })
                    .join("")
            }
        }

        if (isInView) {
            setIsScrambling(true)
            interval = setInterval(() => {
                if (sequential) {
                    if (revealedIndices.size < text.length) {
                        const nextIndex = getNextIndex()
                        revealedIndices.add(nextIndex)
                        setDisplayText(shuffleText(text))
                    } else {
                        clearInterval(interval)
                        setIsScrambling(false)
                    }
                } else {
                    setDisplayText(shuffleText(text))
                    currentIteration++
                    if (currentIteration >= maxIterations) {
                        clearInterval(interval)
                        setIsScrambling(false)
                        setDisplayText(text)
                    }
                }
            }, scrambleSpeed)
        }

        return () => {
            if (interval) clearInterval(interval)
        }
    }, [
        isInView,
        text,
        characters,
        scrambleSpeed,
        useOriginalCharsOnly,
        sequential,
        revealDirection,
        maxIterations,
    ])

    return (
        <motion.span
            ref={ref}
            className={cn("inline-block whitespace-pre-wrap", className)}
            {...props}
        >
            <span className="sr-only">{displayText}</span>
            <span aria-hidden="true">
                {displayText.split("").map((char, index) => (
                    <span
                        key={index}
                        className={cn(
                            revealedIndices.has(index) || !isScrambling
                                ? className
                                : scrambledClassName
                        )}
                    >
                        {char}
                    </span>
                ))}
            </span>
        </motion.span>
    )
}

export default ScrambleScroll
