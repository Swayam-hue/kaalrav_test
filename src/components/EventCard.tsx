type EventCardProps = {
  eventName: string;
  miniInfo: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  conductingBody: string;
  contactEmail: string;
  contactPhone: string;
  price: number;
  category: string;
  capacity: number;
  onOpen: () => void;
};

const EventCard = ({
  eventName,
  miniInfo,
  date,
  time,
  onOpen,
}: EventCardProps) => {
  return (
    <div className="rounded-lg mb-10">
      {/* image of the event */}
      <img
        src=""
        alt="image"
        className="h-69 w-full bg-secondaryText rounded-lg"
      />

      {/* text cont */}
      <div className="px-5 py-3">
        <p className="text-primaryText text-xl font-bold tracking-tight">
          {eventName}
        </p>
        <p className="text-sm text-secondaryText">{miniInfo}</p>

        <div className="text-primaryText opacity-50 flex items-center justify-between">
          <p>{date}</p>
          <p>{time}</p>
        </div>

        {/* redirect wala button */}
        <div className="w-full flex justify-end">
          <button
            onClick={onOpen}
            className=" bg-secondaryText px-4 py-1 text-background rounded-full mt-3 text-sm  font-bold"
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
