'use client'

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

interface Props {
  data: {
    session: string
    average: number
  }[]
}

export default function StatsChart({ data }: Props) {
  return (
    <div className='h-80'>
      <ResponsiveContainer width='100%' height='100%'>
        <LineChart data={data}>
          <XAxis dataKey='session' />

          <YAxis />

          <Tooltip />

          <Line type='monotone' dataKey='average' />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
