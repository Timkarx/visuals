import { cn } from "app/utils/cn";
import React from "react";
import { motion, MotionValue } from "framer-motion";

const transition = {
	duration: 0,
	ease: "linear",
};

export default function Flow({ pathLengths }: { pathLengths: MotionValue[] }) {
	return (
		<div>
			<svg
				width="550"
				height="650"
				version="1.1"
				viewBox="0 0 550 650"
				xmlns="http://www.w3.org/2000/svg"
			>
				<g
					transform="translate(-24.961 -46.13)"
					fill="none"
					stroke="#000"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<g>
						<path d="m170.84 328.59h8.0191v15.804h-8.0191z" />
						<motion.path
							d="m170.84 328.59h8.0191v15.804h-8.0191z"
							transition={transition}
						/>
						<path d="m159.19 344.44h281.63v111.11h-281.63z" />
						<rect
							x="249.7"
							y="328.64"
							width="8.0191"
							height="15.804"
						/>
						<rect
							transform="rotate(90)"
							x="392.97"
							y="-159.19"
							width="8.0191"
							height="15.804"
						/>
						<rect
							transform="rotate(90)"
							x="359.47"
							y="-456.64"
							width="8.0191"
							height="15.804"
						/>
						<rect
							transform="rotate(90)"
							x="414.66"
							y="-456.67"
							width="8.0191"
							height="15.804"
						/>
						<path d="m174.87 328.23v-241.74" />
						<path d="m253.68 328.84v-125.64" />
						<path
							transform="translate(.7777 .021413)"
							d="m142.35 397.09h-77.046a10 10 45 0 1-10-10v-176.94"
						/>
						<path
							transform="matrix(-1 0 0 1 599.3 21.716)"
							d="m142.35 397.09h-77.046a10 10 45 0 1-10-10v-176.94"
						/>
						<circle
							cx="174.74"
							cy="84.076"
							r="2.3015"
						/>
						<circle
							cx="55.932"
							cy="207.51"
							r="2.3015"
						/>
						<circle
							cx="299.86"
							cy="658.18"
							r="2.3015"
						/>
						<circle
							cx="253.55"
							cy="200.84"
							r="2.3015"
						/>
						<circle
							cx="499.03"
							cy="263.24"
							r="2.3015"
						/>
						<circle
							cx="543.99"
							cy="229.33"
							r="2.3015"
						/>
						<path d="m456.69 363.64h32.45a10 10 135 0 0 10-10v-87.899" />
					</g>
					<path
						transform="matrix(.2277 0 0 .2277 245.34 349.81)"
						d="m279.45 464.69-40.266 69.743-40.266-69.743z"
						stroke-width="4.3918"
					/>
					<path d="m299.79 471.58v183.74" />
				</g>
			</svg>{" "}
		</div>
	);
}
