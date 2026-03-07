import { Calendar, Clock } from "lucide-react";

type EventCardProps = {
  name: string;
  description: string;
  date: string;
  time: string;
  img: string;
  isFull?: boolean;
  registrationClosed?: boolean;
  onOpen: () => void;
};

const EventCard = ({
  name,
  description,
  date,
  time,
  img,
  isFull,
  registrationClosed,
  onOpen,
}: EventCardProps) => {
  return (
    <div className="rounded-lg mb-10 relative">
      {/* status badge */}
      {registrationClosed ? (
        <div className="absolute top-2 right-2 z-20 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-lg animate-pulse">
          REGISTRATION CLOSED
        </div>
      ) : isFull ? (
        <div className="absolute top-2 right-2 z-20 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-lg animate-pulse">
          SLOTS FULL
        </div>
      ) : null}
      {/* image of the event */}
      <div className="overflow-hidden rounded-lg">
        <img
          src={img || ""}
          alt="image"
          className={`h-69 w-full bg-secondaryText object-cover transition-transform duration-500 hover:scale-105 ${(isFull || registrationClosed) ? 'grayscale opacity-60' : ''}`}
        />
      </div>

      {/* text cont */}
      <div className="px-5 py-3">
        <p className="text-primaryText text-2xl font-bold tracking-tight mb-1">
          {name}
        </p>
        <p className="text-xs text-secondaryText leading-4 mb-2">
          {description}
        </p>

        <div className="text-primaryText opacity-90 flex items-center justify-between">
          <div className="flex gap-2 text-sm items-center">
            <Calendar size={18} />
            <p>{date}</p>
          </div>

          <div className="flex gap-2 text-sm items-center">
            <Clock size={18} />
            <p>{time}</p>
          </div>
        </div>

        {/* redirect wala button */}
        <div className="w-full flex justify-end">
          <button
            onClick={onOpen}
            className="bg-secondaryText px-4 py-1 text-background rounded-full mt-3 text-sm font-bold shadow-[0_0_20px_rgba(255,255,255,0.5)] hover:shadow-[0_0_30px_rgba(255,255,255,0.8)] transition-shadow duration-300"
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
