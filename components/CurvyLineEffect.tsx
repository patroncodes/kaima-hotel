"use client";

import { motion } from "motion/react";

const CurvyLineEffect = () => {
  const paths = [
    "M 0 100 Q 200 0 380 100",
    "M 30 120 Q 210 40 360 90",
    "M 600 90 Q 190 10 350 110",
  ];

  return (
    <svg width="400" height="200" viewBox="0 0 400 200" fill="none">
      {paths.map((path, idx) => (
        <motion.path
          key={`path-${idx}`}
          d={path}
          stroke="#c9a55a"
          strokeWidth="3"
          strokeLinecap="round"
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: 1,
            opacity: 1,
            strokeWidth: [2, 3, 2.5],
          }}
          transition={{
            duration: 1.8,
            delay: idx * 0.2,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
};
export default CurvyLineEffect;
