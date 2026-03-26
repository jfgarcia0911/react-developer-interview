import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useDebounce from "../../hooks/useDebounce";
import { searchAnime } from "../../services/animeService";
import { X } from "lucide-react";
import LoadingSpinner from "../ui/LoadingSpinner";

export default function Typeahead() {
	const [query, setQuery] = useState("");
	const [results, setResults] = useState([]);
	const [loading, setLoading] = useState(false);
 const [error, setError] = useState(null);
	const debouncedQuery = useDebounce(query, 500);

	const handleQuery = () => {
		setQuery("");
	};

	useEffect(() => {
		const trimmed = debouncedQuery?.trim();
		if (!trimmed) {
			setResults([]);
			return;
		}
		const controller = new AbortController();
		const fetchData = async () => {
			setLoading(true);
			try {
				const data = await searchAnime(trimmed, { signal: controller.signal });
				setResults(data);
			} catch (err) {
				if (err.name !== "AbortError") {
					console.error(err);
          setError('Failed to load results.');
				}
			} finally {
				setLoading(false);
			}
		};

		fetchData();

		return () => controller.abort();
	}, [debouncedQuery]);

	return (
		<div className="flex flex-col items-center justify-center w-full">
			<div className="relative w-full max-w-lg">
				<input
					type="text"
					aria-label="Search anime"
					className="w-full p-2 border-b border-gray-400 outline-none "
					placeholder="Search anime..."
					value={query}
					onChange={(e) => setQuery(e.target.value)}
				/>
				{query.trim() !== "" &&
					(loading ? (
						<LoadingSpinner className="absolute -top-9 -right-10  " />
					) : (
						<X
							aria-label="Clear search"
							onClick={handleQuery}
							className="absolute h-5 w-5 top-3 right-2 cursor-pointer hover:text-red-500"
						/>
					))}
			</div>

			{results.length > 0 && (
				<div className="max-w-7xl ">
					<h2 className=" mt-4  text-left  text-2xl font-semibold mb-4">
						Top Results
					</h2>
					<ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6   ">
						{results.map((anime) => (
							<Link
								to={`/anime/${anime.mal_id}`}
								key={anime.mal_id}
								className="relative p-2 cursor-pointer group "
							>
								<img
									src={anime.images?.jpg?.image_url ?? "/placeholder.png"}
									alt={anime.title}
									className="w-full h-55 object-cover rounded"
								/>
								<p className="mt-2 font-semibold text-left">{anime.title}</p>

								<div className="absolute p-4 top-0 bg-gray-300 inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded">
									<h2 className="mt-2 font-semibold text-left">
										{anime.title}{" "}
									</h2>
									{anime.score !== null && (
										<div className="flex items-center mt-4 gap-1">
											<p className="font-semibold text-left">
												{anime.score} &#9733;
											</p>
											<p> ({anime.scored_by})</p>
										</div>
									)}
									<p className="mt-2">
										{anime.episodes}{" "}
										{anime.episodes === 1 ? "Episode" : "Episodes"}
									</p>
									<p className="mt-2 line-clamp-4 ">{anime.synopsis}</p>
								</div>
							</Link>
						))}
					</ul>
				</div>
			)}

      {error && (
        <div className="mt-10 text-red-500 text-center">{error}</div>
      )}

			{debouncedQuery?.trim() && !loading && results.length === 0 && (
				<div className="max-w-7xl mt-10 w-full h-100 border-3 border-dotted flex flex-col justify-center items-center text-sm p-10 gap-5">
					<img
						src="/empty-search.png"
						alt="empty search icon"
						className="w-full h-60 object-contain rounded"
					/>
					<h2 className="text-center">
						Sorry, no results were found. Check your spelling or <br /> try
						searching for something else.
					</h2>
				</div>
			)}
		</div>
	);
}
