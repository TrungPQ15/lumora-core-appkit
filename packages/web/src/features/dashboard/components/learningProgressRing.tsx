"use client"

import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts"
import {
  ChartContainer,
  type ChartConfig,
} from "@trungpq15/lumora-core-web/components/controls"

const config: ChartConfig = {
  progress: { label: "Progress", color: "var(--chart-1)" },
}

/** Decorative ring; the percentage is also exposed as text through the accessible label. */
export function LearningProgressRing({
  percent,
  label,
}: Readonly<{ percent: number; label: string }>) {
  return (
    <div
      aria-label={`${label}: ${percent}%`}
      className="relative size-32 shrink-0"
      role="img"
    >
      <ChartContainer className="aspect-square size-full" config={config}>
        <RadialBarChart
          accessibilityLayer={false}
          barSize={12}
          data={[
            { name: "progress", value: percent, fill: "var(--color-progress)" },
          ]}
          endAngle={-270}
          innerRadius="78%"
          outerRadius="100%"
          startAngle={90}
        >
          <PolarAngleAxis
            angleAxisId={0}
            domain={[0, 100]}
            tick={false}
            type="number"
          />
          <RadialBar
            angleAxisId={0}
            background={{ fill: "var(--muted)" }}
            cornerRadius={8}
            dataKey="value"
            isAnimationActive={false}
          />
        </RadialBarChart>
      </ChartContainer>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid place-content-center text-center"
      >
        <span className="text-2xl font-semibold tracking-tight tabular-nums">
          {percent}%
        </span>
      </div>
    </div>
  )
}
