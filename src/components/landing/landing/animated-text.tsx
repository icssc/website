import { motion, type Variants } from "motion/react";
import { useInView } from "react-intersection-observer";

const characterAnimation: Variants = {
	hidden: {
		opacity: 0,
		y: "25%",
	},
	visible: {
		opacity: 1,
		y: 0,
		transition: {
			duration: 0.5,
			ease: [0.2, 0.65, 0.3, 0.9],
		},
	},
};

export function AnimatedText({ text }: { text: string }) {
	const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });
	return (
		<div>
			<motion.div
				aria-hidden="true"
				initial="hidden"
				ref={ref}
				animate={inView ? "visible" : "hidden"}
				transition={{ staggerChildren: 0.1 }}
				className="inline-block whitespace-nowrap"
			>
				{text.split("").map((character, index) => (
					<motion.div
						// biome-ignore lint/suspicious/noArrayIndexKey: the letters in this label never change order.
						key={index}
						variants={characterAnimation}
						className="inline-block"
					>
						{character}
					</motion.div>
				))}
			</motion.div>
		</div>
	);
}
