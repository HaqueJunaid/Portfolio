interface DotColors {
    color: "green" | "blue" | "yellow" | "red" | "orange" | "purple" | "pink" | "gray" | "black" | "white"
}

const colorClasses: Record<DotColors["color"], string> = {
    green: "border-green-800 bg-green-200",
    blue: "border-blue-800 bg-blue-200",
    yellow: "border-yellow-800 bg-yellow-200",
    red: "border-red-800 bg-red-200",
    orange: "border-orange-800 bg-orange-200",
    purple: "border-purple-800 bg-purple-200",
    pink: "border-pink-800 bg-pink-200",
    gray: "border-gray-800 bg-gray-200",
    black: "border-neutral-800 bg-neutral-200",
    white: "border-neutral-800 bg-white",
}

const Dot = ({ color }: DotColors) => {
    return (
        <div className={`inline-block size-3 rounded-full border-2 ${colorClasses[color]}`} />
    )
}

export default Dot