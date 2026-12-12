interface BageInterface {
  label: string | number | null
  type: "green" | "blue" | "yellow" | "numeric" | null
  circle: boolean | null | undefined
}

const Badge = ({ label, type, circle }: BageInterface) => {
  return (
    <div className={`flex items-center justify-center gap-2 font-mono px-4 py-2.5 leading-none uppercase rounded-md ${type === "green" ? "bg-green-200 text-green-800" : type === "blue" ? "bg-blue-200 text-blue-800" : type === "yellow" ? "bg-yellow-200 text-yellow-800" : type === "numeric" ? "bg-stone-200 text-stone-900 rounded-full!" : null} `}>
      {circle && <span className={`inline-block size-2 rounded-full bg-${type === "green" ? "green" : type === "blue" ? "blue" : type === "yellow" ? "yellow" : "stone"}-800`} />}
      <span>{label}</span>
    </div>
  )
}

export default Badge