import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background with parallax-like zoom */}
      <motion.img
        src={heroBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.55 }}
        transition={{ duration: 3, ease: "easeOut" }}
      />
      {/* Animated gradient overlay */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        style={{
          background: "radial-gradient(ellipse at 50% 40%, transparent 0%, hsl(var(--background) / 0.5) 50%, hsl(var(--background)) 100%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />

      {/* Floating glow orbs */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full opacity-25 blur-[120px]"
        style={{ background: "hsl(183, 100%, 50%)" }}
        animate={{ x: [0, 120, -80, 40, 0], y: [0, -80, 60, -40, 0], scale: [1, 1.4, 0.8, 1.2, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full opacity-20 blur-[100px] top-10 right-10"
        style={{ background: "hsl(260, 80%, 60%)" }}
        animate={{ x: [0, -100, 50, -30, 0], y: [0, 70, -50, 30, 0], scale: [1, 0.7, 1.3, 0.9, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[350px] h-[350px] rounded-full opacity-15 blur-[90px] bottom-20 left-20"
        style={{ background: "hsl(320, 80%, 55%)" }}
        animate={{ x: [0, 60, -90, 0], y: [0, -40, 70, 0], scale: [1, 1.3, 0.7, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.p
            className="font-accent text-primary text-lg sm:text-xl md:text-2xl tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4"
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.3em" }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            Welcome to
          </motion.p>
          <motion.h1
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold gradient-text leading-tight mb-4 sm:mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, type: "spring", stiffness: 100 }}
          >
            TECH-VENTURE
          </motion.h1>
          <motion.p
            className="text-muted-foreground text-base sm:text-lg md:text-xl lg:text-2xl max-w-xs sm:max-w-lg md:max-w-2xl mx-auto mb-3 sm:mb-4 font-body leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            A young startup fueled by curiosity and passion. We may be new, but we dream big
            and build bold — one project at a time.
          </motion.p>
          <motion.p
            className="text-sm sm:text-base text-muted-foreground/60 font-accent tracking-wider mb-8 sm:mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Learning • Building • Growing • Shipping
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0"
        >
          <a
            href="/projects"
            className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 rounded-lg font-accent text-xs sm:text-sm tracking-wider uppercase bg-primary text-primary-foreground hover:shadow-[0_0_30px_hsl(183_100%_50%/0.4)] transition-all duration-300"
          >
            View Projects
          </a>
          <a
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 rounded-lg font-accent text-xs sm:text-sm tracking-wider uppercase border border-primary/50 text-primary hover:bg-primary/10 transition-all duration-300"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
