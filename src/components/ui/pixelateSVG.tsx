interface PixelateSvgFilterProps {
    id: string
    size?: number
}

export default function PixelateSvgFilter({
    id = "pixelate-filter",
    size = 16,
}: PixelateSvgFilterProps) {
    // Ensure valid size
    const safeSize = Math.max(1, size);
    const radius = Math.floor(safeSize / 2);

    return (
        <svg className="absolute inset-0 pointer-events-none" style={{ position: 'absolute', width: '100%', height: '100%', display: 'block' }}>
            <defs>
                <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
                    <feFlood x={radius} y={radius} width="1" height="1" />
                    <feComposite width={safeSize} height={safeSize} />
                    <feTile result="a" />
                    <feComposite in="SourceGraphic" in2="a" operator="in" />
                    <feMorphology operator="dilate" radius={radius + 0.5} />
                </filter>
            </defs>
        </svg>
    )
}
