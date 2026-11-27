import {
	getShareSnapshot,
	type NormalizedShareRecord,
} from "@/lib/share-utils";

interface ShareItem {
	id: string;
	category: "MAJORITY" | "PUBLIC" | string;
	value: string;
}

const StakeholderCharts = ({
	badge = "Shareholders",
	title = "Share Structure & Distribution",
	desc = "Our transparent shareholding structure reflects our commitment to balanced ownership and public participation.",
	shares = [],
	lang = "en",
}: {
	badge?: string;
	title?: string;
	desc?: string;
	shares?: ShareItem[];
	lang?: string;
}) => {
	// Determine which labels to use
	const isId = lang === "id";
	const liveShares = shares;

	const { data, totalValue } = getShareSnapshot(liveShares);
	const majorityShare = data.find(
		(share) => share.normalizedCategory === "MAJORITY",
	);
	const publicShare = data.find(
		(share) => share.normalizedCategory === "PUBLIC",
	);
	const majorityValue = majorityShare?.numericValue || 0;
	const publicValue = publicShare?.numericValue || 0;

	const getShareName = (share?: NormalizedShareRecord) => {
		if (!share) {
			return isId ? "Data belum tersedia" : "No data";
		}

		if (share.normalizedCategory === "MAJORITY") {
			// return isId ? "Pemegang Saham Mayoritas" : "Majority Stakeholder";
			return "GX Archipelago Pte.Ltd";
		}

		if (share.normalizedCategory === "PUBLIC") {
			return isId ? "Publik" : "Public";
		}

		return share.category;
	};

	// Calculate percentages
	// If total is 0 (no data), avoid NaN
	const majorityPercent =
		totalValue > 0
			? Number(((majorityValue / totalValue) * 100).toFixed(1))
			: 0;
	const publicPercent =
		totalValue > 0 ? Number(((publicValue / totalValue) * 100).toFixed(1)) : 0;

	// Format numbers with dots
	const formatNumber = (num: number) => num.toLocaleString("id-ID"); // 'id-ID' uses dots for thousands

	const dataDisplay = [
		{
			name: getShareName(majorityShare),
			value: majorityPercent,
			shares: formatNumber(majorityValue),
			color: "#5A80B9",
			category: "MAJORITY",
		},
		{
			name: getShareName(publicShare),
			value: publicPercent,
			shares: formatNumber(publicValue),
			color: "#94a3b8", // Gray-ish blue for public
			category: "PUBLIC",
		},
	];

	// Rounded caps need a minimum arc length to stay visible.
	const arcPercent = (percent: number) =>
		percent > 0 ? Math.min(100, Math.max(percent, 2)) : 0;
	const majorityArc = arcPercent(majorityPercent);
	const publicArc = arcPercent(publicPercent);

	return (
		<section className="w-full py-20 bg-white">
			<div className="mx-auto max-w-[1440px] px-4 md:px-10">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
					{/* Left: Text Content */}
					<div className="flex flex-col gap-6">
						<div className="inline-flex items-center justify-center rounded-full bg-[#f2f7ff] px-4 py-1.5 w-fit text-sm font-medium text-[#5a80b9] ring-1 ring-inset ring-[#5a80b9]/15">
							{badge}
						</div>
						<h2 className="text-3xl md:text-5xl font-bold text-[#323441] leading-tight">
							{title}
						</h2>
						<p className="text-lg text-gray-600 leading-relaxed max-w-xl">
							{desc}
						</p>

						<div className="flex flex-col gap-4 mt-4">
							{dataDisplay.map((item, idx) => (
								<div
									key={idx}
									className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 transition-all hover:shadow-md"
								>
									<div
										className="w-4 h-4 rounded-full shrink-0"
										style={{ backgroundColor: item.color }}
									/>
									<div>
										<h4 className="font-semibold text-[#323441]">
											{item.name}
										</h4>
										<p className="text-sm text-gray-500">
											{item.shares} Shares
										</p>
									</div>
									<div
										className="ml-auto text-2xl font-bold"
										style={{ color: item.color }}
									>
										{item.value}%
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Right: Charts */}
					<div className="flex flex-row gap-6 justify-center items-center flex-wrap">
						{/* Chart 1: Majority */}
						<div className="relative w-[280px] h-[280px] flex flex-col items-center justify-center">
							<div className="absolute inset-0">
								<svg
									className="absolute inset-0 h-full w-full"
									viewBox="0 0 280 280"
									preserveAspectRatio="xMidYMid meet"
									aria-hidden="true"
								>
									<title>{`${dataDisplay[0].name}: ${majorityPercent}%`}</title>
									<circle
										cx="140"
										cy="140"
										r="90"
										fill="none"
										stroke="#f1f5f9"
										strokeWidth="20"
									/>
									{majorityArc > 0 && (
										<circle
											cx="140"
											cy="140"
											r="90"
											fill="none"
											stroke={dataDisplay[0].color}
											strokeWidth="20"
											strokeLinecap="round"
											pathLength={100}
											strokeDasharray={`${majorityArc} ${100 - majorityArc}`}
											transform="rotate(-90 140 140)"
										/>
									)}
								</svg>
							</div>
							<div className="text-center z-10">
								<span className="block text-4xl font-bold text-[#323441]">
									{majorityPercent}%
								</span>
								<span className="text-xs text-gray-500 font-medium uppercase tracking-wider mt-1">
									{/* {isId ? "Mayoritas" : "Majority"} */}
									Pengendali
								</span>
							</div>
						</div>

						{/* Chart 2: Public */}
						<div className="relative w-[280px] h-[280px] flex flex-col items-center justify-center">
							<div className="absolute inset-0">
								<svg
									className="absolute inset-0 h-full w-full"
									viewBox="0 0 280 280"
									preserveAspectRatio="xMidYMid meet"
									aria-hidden="true"
								>
									<title>{`${dataDisplay[1].name}: ${publicPercent}%`}</title>
									<circle
										cx="140"
										cy="140"
										r="90"
										fill="none"
										stroke="#f1f5f9"
										strokeWidth="20"
									/>
									{publicArc > 0 && (
										<circle
											cx="140"
											cy="140"
											r="90"
											fill="none"
											stroke={dataDisplay[1].color}
											strokeWidth="20"
											strokeLinecap="round"
											pathLength={100}
											strokeDasharray={`${publicArc} ${100 - publicArc}`}
											transform="rotate(-90 140 140)"
										/>
									)}
								</svg>
							</div>
							<div className="text-center z-10">
								<span className="block text-4xl font-bold text-[#323441]">
									{publicPercent}%
								</span>
								<span className="text-xs text-gray-500 font-medium uppercase tracking-wider mt-1">
									{isId ? "Publik" : "Public"}
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default StakeholderCharts;
