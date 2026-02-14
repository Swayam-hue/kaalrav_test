type EventCardProps = {
  name: string;
  description: string;
  category: string;
  onOpen: () => void;
};

const EventCard = ({
  name,
  description,
  category,
  // date,
  // time,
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
        <p className="text-primaryText text-2xl font-bold tracking-tight mb-2">
          {name}
        </p>
        <p className="text-xs text-secondaryText leading-4 mb-2">
          {description}
        </p>

        <div className="text-primaryText opacity-50 flex items-center justify-between">
          <p>Category:</p>
          <p>{category}</p>
          {/* <p>{date}</p> */}
          {/* <p>{time}</p> */}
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
