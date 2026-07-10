import { motion } from "framer-motion";
import Waveform from "../ui/Waveform";
import "./PageHeader.css";

export default function PageHeader({ eyebrow, title, sub }) {
  return (
    <section className="page-header">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-eyebrow">{eyebrow}</p>
          <h1 className="page-header__title">{title}</h1>
          {sub && <p className="page-header__sub">{sub}</p>}
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Waveform variant="divider" barCount={56} />
        </motion.div>
      </div>
    </section>
  );
}
