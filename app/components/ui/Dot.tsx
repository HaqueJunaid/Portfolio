import { DOT_COLOR_CLASSES } from "@/app/constants";
import type { DotColors } from "@/app/types";

const Dot = ({ color }: DotColors) => {
    return (
        <div className={`inline-block size-2 sm:size-3 rounded-full border sm:border-2 ${DOT_COLOR_CLASSES[color]}`} />
    )
}

export default Dot