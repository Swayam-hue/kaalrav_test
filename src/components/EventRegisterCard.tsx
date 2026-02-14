import { Users } from "lucide-react";

type EventRegisterCardProp = {
  name: string;
  eventType: string;
  minTeamSize: number | null;
  maxTeamSize: number | null;
  selected?: boolean;
  onClick: () => void;
};

const EventRegisterCard = ({
  name,
  eventType,
  minTeamSize,
  maxTeamSize,
  selected,
  onClick,
}: EventRegisterCardProp) => {
  return (
    <div
      onClick={onClick}
      className={`border px-5 py-3 rounded-xl cursor-pointer transition
      ${
        selected
          ? "border-green-500 opacity-50"
          : "border-secondaryText/70 bg-background/80 hover:bg-background/60"
      }`}
    >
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
