import React from 'react';
import { motion, Variants } from 'framer-motion';

export type RunningAnimationType =
  | 'slide-up'
  | 'slide-right'
  | 'flip-3d'
  | 'pop-spring'
  | 'wave-drift'
  | 'auto';

type RunningWordingProps = {
  children?: React.ReactNode;
  text?: string;
  animationType?: RunningAnimationType;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  className?: string;
  delay?: number;
  stagger?: number;
  variantIndex?: number;
};

const animationStyles: Record<
  Exclude<RunningAnimationType, 'auto'>,
  Variants
> = {
  'slide-up': {
    hidden: {
      opacity: 0,
      y: 32,
      filter: 'blur(6px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.52,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  },
  'slide-right': {
    hidden: {
      opacity: 0,
      x: -28,
      rotate: -4,
      filter: 'blur(5px)',
    },
    visible: {
      opacity: 1,
      x: 0,
      rotate: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.48,
        ease: [0.25, 1, 0.5, 1],
      },
    },
  },
  'flip-3d': {
    hidden: {
      opacity: 0,
      rotateX: -65,
      y: 22,
      transformOrigin: 'top center',
    },
    visible: {
      opacity: 1,
      rotateX: 0,
      y: 0,
      transition: {
        duration: 0.56,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  },
  'pop-spring': {
    hidden: {
      opacity: 0,
      scale: 0.65,
      y: 18,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 13,
        stiffness: 170,
      },
    },
  },
  'wave-drift': {
    hidden: {
      opacity: 0,
      x: 20,
      y: 20,
      scale: 0.88,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  },
};

const autoCycleStyles: Array<Exclude<RunningAnimationType, 'auto'>> = [
  'slide-up',
  'slide-right',
  'flip-3d',
  'pop-spring',
  'wave-drift',
];

export default function RunningWording({
  children,
  text,
  animationType = 'auto',
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.055,
  variantIndex = 0,
}: RunningWordingProps) {
  const chosenStyle: Exclude<RunningAnimationType, 'auto'> =
    animationType === 'auto'
      ? autoCycleStyles[Math.abs(variantIndex) % autoCycleStyles.length]
      : animationType;

  const wordVariants = animationStyles[chosenStyle];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  let wordCounter = 0;

  function renderNodes(node: React.ReactNode): React.ReactNode {
    if (typeof node === 'string') {
      const words = node.split(/\s+/).filter(Boolean);
      return words.map((word) => {
        const key = `w-${wordCounter++}-${word}`;
        return (
          <motion.span
            key={key}
            variants={wordVariants}
            className="inline-block mr-[0.26em]"
            style={
              chosenStyle === 'flip-3d'
                ? { transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }
                : undefined
            }
          >
            {word}
          </motion.span>
        );
      });
    }

    if (Array.isArray(node)) {
      return node.map((child, idx) => (
        <React.Fragment key={idx}>{renderNodes(child)}</React.Fragment>
      ));
    }

    if (React.isValidElement(node)) {
      const element = node as React.ReactElement<{
        children?: React.ReactNode;
        className?: string;
      }>;
      return React.cloneElement(element, {
        children: renderNodes(element.props.children),
      });
    }

    return node;
  }

  const contentToRender = children !== undefined ? children : text || '';
  const MotionComponent = motion[as] as any;

  return (
    <MotionComponent
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
      style={chosenStyle === 'flip-3d' ? { perspective: 1000 } : undefined}
    >
      {renderNodes(contentToRender)}
    </MotionComponent>
  );
}
