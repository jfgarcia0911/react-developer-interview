import Typeahead from "../components/search/Typeahead";
import Test from "./test";

export default function Home() {
	return (
		<>
			{" "}
			<div className="w-full p-10  bg-gray-200">
				<h1 className=" md:text-3xl text-center mb-4 font-bold">MyAnimeList</h1>
				<Typeahead />
			</div>
			<Test/>
		</>
	);
}
