import React from 'react';
import { useSelector } from 'react-redux';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Line,
  LineChart,
  Legend,
} from 'recharts';

const CourseEnrollmentBarChart = () => {
  const { course } = useSelector((state) => state.course);

  const data = course.map((item) => ({
    name: item.title.length > 15 ? item.title.slice(0, 15) + "..." : item.title,
    students: item.enrolledStudents?.length || 0,
  }));

  return (
    <div className="w-full h-[100%]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 20, bottom: 30, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-20} textAnchor="end" interval={0} className="text-[9px]" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="students" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={30} />
          <Line type="monotone" dataKey="students" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CourseEnrollmentBarChart;
