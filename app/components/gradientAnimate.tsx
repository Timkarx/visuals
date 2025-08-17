import { cn } from "app/utils/cn";
import React from "react";
import { motion, MotionValue } from "framer-motion";

export default function GradientAnimate() {
	const width = 550;
	const height = 650;
	const degrees = 0;
	return (
		<div>
			<svg
				viewBox={`0 0 ${width} ${height}`}
				width="500"
				height="500"
			>
				<path
					d="m456.69 363.64h32.45a10 10 135 0 0 10-10v-87.899"
					stroke="url(#grad4)"
					strokeWidth="9"
					fill="none"
				/>

				<motion.linearGradient
					animate={{
						y2: [-0.2 * height, height],
						y1: [0, 1.2 * height],
					}}
					transition={{
						duration: 8,
						repeat: Infinity,
						ease: "linear",
					}}
					gradientUnits="userSpaceOnUse"
					id="grad4"
					x2="0"
					gradientTransform={`rotate(${degrees}, ${
						width / 2
					}, ${height / 2})`}
				>
					<GradientColors />
				</motion.linearGradient>
				<linearGradient
					id="grad1"
					x1="0"
					y1="0"
					x2="0"
					y2="2"
					gradientUnits="userSpaceOnUse"
				>
					<GradientColors />
				</linearGradient>
			</svg>
		</div>
	);
}

const GradientColors = () => {
	return (
		<>
			<stop stopColor="#18CCFC" stopOpacity="0"></stop>
			<stop stopColor="#18CCFC"></stop>
			<stop offset="0.325" stopColor="#6344F5"></stop>
			<stop
				offset="1"
				stopColor="#AE48FF"
				stopOpacity="0"
			></stop>
		</>
	);
};
