'use client';

import { motion } from 'framer-motion';
import { Course } from '@/types';
import CourseCard from './CourseCard';

interface CourseGridProps {
  courses: Course[];
}

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 280, damping: 24 },
  },
};

export default function CourseGrid({ courses }: CourseGridProps) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="contents"
    >
      {courses.map((course, index) => (
        <motion.div key={course.id} variants={item} className="contents">
          <CourseCard course={course} index={index} />
        </motion.div>
      ))}
    </motion.div>
  );
}
