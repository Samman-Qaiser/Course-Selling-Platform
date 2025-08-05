import React from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { useSelector } from 'react-redux'

const COLORS = [
  '#8884d8', '#82ca9d', '#ffc658', '#ff8042',
  '#8dd1e1', '#d0ed57', '#a4de6c', '#d88884'
]

const CourseCategoryPieChart = () => {
  const { course } = useSelector((state) => state.course)

  const categoryCount = course.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1
    return acc
  }, {})

  const data = Object.keys(categoryCount).map((key) => ({
    name: key,
    value: categoryCount[key],
  }))

  return (
    <div className="w-full h-[250px] text-[9px] ">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={40}  // ← Donut effect
            outerRadius={60}
            fill="#8884d8"
            paddingAngle={3}
            labelLine={false}
            label={({ name }) => name.length > 10 ? name.slice(0, 10) + "..." : name}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className='text-[9px]' />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CourseCategoryPieChart
