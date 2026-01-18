import { motion } from "framer-motion";

const SectionWrapper = ({ id, title, subtitle, children }) => {
  return (
    <section id={id} className="section">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;
