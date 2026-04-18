"use client"

import React from "react"
import { cn } from "@/lib/utils"

interface TilesProps {
  className?: string
  rows?: number
  cols?: number
  tileClassName?: string
  fixedTileSize?: number
}

export function Tiles({
  className,
  rows = 50,
  cols = 8,
  tileClassName,
  fixedTileSize = 40,
}: TilesProps) {
  const tileDimension = `${fixedTileSize}px`

  return (
    <div
      className={cn(
        "relative z-0 w-full h-full overflow-hidden",
        className
      )}
    >
      <div 
        className="grid w-full h-full"
        style={{
          gridTemplateColumns: `repeat(${cols}, ${tileDimension})`,
          gridTemplateRows: `repeat(${rows}, ${tileDimension})`,
          gap: '0px'
        }}
      >
        {Array.from({ length: rows * cols }).map((_, index) => (
          <div
            key={`tile-${index}`}
            className={cn(
              "border border-neutral-200 dark:border-neutral-700 transition-colors duration-200",
              "hover:bg-neutral-200 dark:hover:bg-neutral-700",
              tileClassName
            )}
          />
        ))}
      </div>
    </div>
  )
}