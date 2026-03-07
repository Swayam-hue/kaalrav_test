import { Users } from "lucide-react";

type EventRegisterCardProp = {
  name: string;
  eventType: string;
  minTeamSize: number | null;
  maxTeamSize: number | null;
  selected?: boolean;
  isFull?: boolean;
  registrationClosed?: boolean;
  remainingSlots?: number | string | null;
  disabled?: boolean;
  img: string;
  onClick: () => void;
  customStats?: React.ReactNode;
};

const EventRegisterCard = ({
  name,
  eventType,
  minTeamSize,
  maxTeamSize,
  selected,
  isFull,
  registrationClosed,
  remainingSlots,
  disabled,
  img,
  onClick,
  customStats,
}: EventRegisterCardProp) => {
  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={`border px-5 py-3 rounded-xl transition relative
      ${disabled
          ? "border-red-500 bg-red-500/10 shadow-[0_0_15px_rgba(239,68,68,0.4)] cursor-not-allowed"
          : selected
            ? isFull
              ? "border-red-500 bg-red-500/10 shadow-[0_0_15px_rgba(239,68,68,0.4)] cursor-pointer"
              : "border-green-400 bg-green-500/10 shadow-[0_0_15px_rgba(74,222,128,0.4)] cursor-pointer"
            : "border-secondaryText/70 bg-background/80 hover:bg-background/60 cursor-pointer"
        }`}
    >
      <img
        src={img || ""}
        alt=""
        loading="lazy"
        className="w-full h-full object-cover opacity-10 absolute top-0 left-0 pointer-events-none"
      />
      <p className="text-primaryText text-lg font-semibold mb-2">{name}</p>

      <p className="text-xs border rounded-lg bg-primaryText/80 text-background w-fit px-2 py-0.5 mb-2">
        {eventType}
      </p>

      <div className="flex items-center justify-between gap-2">
        {customStats ? (
          <div className="text-sm font-medium">{customStats}</div>
        ) : (
          <div className="flex gap-2 items-center text-sm">
            <Users size={16} />
            {minTeamSize != null && maxTeamSize != null && minTeamSize === maxTeamSize
              ? `Fixed Size - ${minTeamSize}`
              : `${minTeamSize ?? 1} - ${maxTeamSize ?? "∞"}`}
          </div>
        )}
        {registrationClosed ? (
          <p className="text-red-500 font-bold text-xs bg-red-500/10 px-2 py-1 rounded-md animate-pulse">
            Registration Closed
          </p>
        ) : (disabled || isFull) ? (
          <p className="text-red-500 font-bold text-xs bg-red-500/10 px-2 py-1 rounded-md animate-pulse">
            Slot Full
          </p>
        ) : null}
        {!disabled &&
          !isFull &&
          remainingSlots !== null &&
          remainingSlots !== undefined && (
            typeof remainingSlots === "string" ? (
              <p className="text-cyan-400 font-semibold text-xs bg-cyan-500/10 px-2 py-1 rounded-md drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
                {remainingSlots}
              </p>
            ) : (
              <p className={`font-bold text-xl drop-shadow-[0_0_10px_rgba(74,222,128,0.8)] ${remainingSlots <= 3 ? "text-orange-400" : "text-green-400"}`}>
                {remainingSlots}
              </p>
            )
          )}
      </div>
    </div>
  );
};

export default EventRegisterCard;
