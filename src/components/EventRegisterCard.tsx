import { Users } from "lucide-react";

type EventRegisterCardProp = {
  name: string;
  eventType: string;
  minTeamSize: number | null;
  maxTeamSize: number | null;
  selected?: boolean;
  img: string;
  onClick: () => void;
};

const EventRegisterCard = ({
  name,
  eventType,
  minTeamSize,
  maxTeamSize,
  selected,
  img,
  onClick,
}: EventRegisterCardProp) => {
  return (
    <div
      onClick={onClick}
      className={`border px-5 py-3 rounded-xl cursor-pointer transition relative
      ${selected
          ? "border-green-400 bg-green-500/10 shadow-[0_0_15px_rgba(74,222,128,0.4)]"
          : "border-secondaryText/70 bg-background/80 hover:bg-background/60"
        }`}
    >
      <img
        src={img || ""}
        alt=""
        className="w-full h-full object-cover opacity-20 blur-sm absolute top-0 left-0"
      />
      <p className="text-primaryText text-lg font-semibold mb-2">{name}</p>

      <p className="text-xs border rounded-lg bg-primaryText/80 text-background w-fit px-2 py-0.5 mb-2">
        {eventType}
      </p>

      <div className="flex gap-2 items-center text-sm">
        <Users size={16} />
        {minTeamSize ?? 1} - {maxTeamSize ?? "∞"}
      </div>
    </div>
  );
};

export default EventRegisterCard;
