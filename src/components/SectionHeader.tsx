import { motion } from 'motion/react';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto mb-16 max-w-3xl text-center"
    >
      <h2 className="font-['Inter',sans-serif] text-[28px] font-medium leading-[1.1] tracking-[-0.02em] text-[#0B1B3A] [text-wrap:balance] md:text-[40px]">
        {title}
      </h2>
      <p className="mx-auto mt-[12px] max-w-[600px] font-['Inter',sans-serif] text-[18px] font-normal leading-relaxed text-[#5B6B86] [text-wrap:balance]">
        {subtitle}
      </p>
    </motion.div>
  );
}
