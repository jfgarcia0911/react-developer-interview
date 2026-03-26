import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAnimeById } from "../../services/animeService";
import { formatDate } from "../../utils/dateUtils";
import LoadingSpinner from "../ui/LoadingSpinner";
import { X } from "lucide-react";
import { formatDuration } from "../../utils/animeUtils";

export default function AnimeCard() {
	const { id } = useParams();
	const navigate = useNavigate();
	const [anime, setAnime] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

  // Use optional chaining and nulish coalescing to safely access nested data
	const airedString = anime?.aired?.string || "";
	const fromDate = anime?.aired?.prop?.from
		? formatDate(anime.aired.prop.from)
		: "";
	const toDate = anime?.aired?.prop?.to ? formatDate(anime.aired.prop.to) : "";

	let displayAired = airedString;
	if (fromDate && toDate) displayAired = `${fromDate} to ${toDate}`;
	else if (fromDate && !toDate) displayAired = `${fromDate} to present`;
	else if (!fromDate && toDate) displayAired = `Until ${toDate}`;

	const score = anime?.score ?? "N/A";
	const genreNames = (anime?.genres || []).map((g) => g.name).join(", ");
	const studioName = anime?.studios?.[0]?.name ?? "N/A";
	const seasonYear =
		anime?.season && anime?.year
			? `${anime.season.charAt(0).toUpperCase() + anime.season.slice(1)} ${anime.year}`
			: "Unknown";

	const durationDisplay = formatDuration(anime);

	useEffect(() => {
    // AbortController for request cancellation
		const controller = new AbortController();

		const fetchData = async () => {
			setLoading(true);
			setError(null);
			try {
				const data = await getAnimeById(id, { signal: controller.signal });
				setAnime(data);
			} catch (err) {
				if (err.name !== "AbortError") {
					setError("Failed to load anime details.");
					console.error(err);
				}
			} finally {
				setLoading(false);
			}
		};

		fetchData();

		return () => controller.abort();
	}, [id]);

	if (loading) {
		return (
			<div className="flex justify-center items-center h-64">
				<LoadingSpinner />
			</div>
		);
	}
	if (error) {
		return (
			<div className="text-center text-red-500 mt-10">
				<p>{error}</p>
				<button
					onClick={() => window.location.reload()}
					className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
				>
					Retry
				</button>
			</div>
		);
	}
	return (
		<>
      {/* Use flexbox and responsive modifiers to create a column layout on mobile */}
			<div className="relative w-full max-w-4xl mx-auto p-4 bg-gray-300 rounded flex flex-col md:flex-row justify-center gap-4">
        {/* Use navigate(-1) to return to the previous page */}
				<button onClick={() => navigate(-1)} className="absolute top-2 right-2">
					<X className="h-5 w-5 cursor-pointer hover:text-red-500" />
				</button>
				{anime ? (
					<>
						<img
							src={anime?.images?.jpg?.image_url ?? "/placeholder.png"}
							alt={anime?.title ?? "Anime"}
							className="h-80 object-contain"
						/>
						<div className="text-sm">
							<h1 className="text-lg md:text-2xl font-bold">
								{anime?.title ?? "N/A"}
							</h1>
							<p className="mt-2  ">{anime?.synopsis ?? "N/A"}</p>
							<div className="flex justify-start mt-4 gap-4 ">
								<div className="w-1/2">
									<p>
										<strong>Type:</strong> {anime.type}
									</p>
									<p>
										<strong>Studios:</strong> {studioName}
									</p>
									<p>
										<strong>Date aired:</strong> {displayAired}
									</p>
									<p>
										<strong>Genre:</strong> {genreNames || "N/A"}
									</p>
								</div>
								<div className="w-1/2">
									<p>
										<strong>Scores:</strong> {score}
									</p>
									<p>
										<strong>Premiered:</strong> {seasonYear}
									</p>
									<p>
										<strong>Duration:</strong> {durationDisplay}
									</p>
									<p>
										<strong>Status:</strong> {anime.status ?? "N/A"}
									</p>
								</div>
							</div>
						</div>
					</>
				) : (
					<LoadingSpinner />
				)}
			</div>
		</>
	);
}
