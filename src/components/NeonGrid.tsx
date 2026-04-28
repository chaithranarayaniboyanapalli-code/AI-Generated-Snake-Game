import React from "react";
import { motion } from "motion/react";

export default function NeonGrid() {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:40px_40px]"
        style={{
          perspective: '1000px',
          transform: 'rotateX(60deg) translateY(-20%)',
          transformOrigin: 'top'
        }}
      >
        <motion.div 
          animate={{ backgroundPosition: ['0px 0px', '0px 40px'] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-full h-[200%] bg-[linear-gradient(to_right,rgba(0,243,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,243,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
    </div>
  );
}
