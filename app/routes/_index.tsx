import type { MetaFunction } from "@remix-run/node";
import GoogleGeminiEffect from "../components/gemini";
import { useMotionValue } from "framer-motion";
import Flow from "../components/flow";
import GradientAnimate from "../components/gradientAnimate";

export const meta: MetaFunction = () => {
	return [
		{ title: "New Remix App" },
		{ name: "description", content: "Welcome to Remix!" },
	];
};

export default function Index() {
	const x = useMotionValue(0);
	return (
		<div className="font-sans p-4">
			<GradientAnimate />
			<h1 className="text-3xl">Welcome to Remix</h1>
		</div>
	);
}
