import EventCard from "../components/EventCard";
import { apiBaseUrl } from "../config/config";

const EventsPage = () => {
  const eventData = [
    {
      id: 1,
      eventName: "RagnaRock – Battle of Bands",
      miniInfo: "A high-voltage showdown where music meets mayhem.",
      date: "2026-03-14",
      time: "18:30",
    },
    {
      id: 2,
      eventName: "Mr & Ms Kaalrav",
      miniInfo:
        "A cultural talent and personality contest celebrating diversity.",
      date: "2026-03-15",
      time: "16:00",
    },
    {
      id: 3,
      eventName: "Fashion Show",
      miniInfo: "An evening of style, creativity, and cultural expression.",
      date: "2026-03-16",
      time: "19:00",
    },
    {
      id: 4,
      eventName: "DJ Night",
      miniInfo: "Dance the night away with live DJ performances.",
      date: "2026-03-16",
      time: "21:30",
    },
  ];

    const callapi = async () => {
      fetch(`${apiBaseUrl}/home`)
        .then((response) => response.json())
        .then((data) => {
          console.log("API Response:", data);
        })
        .catch((error) => {
          console.error("Error fetching events:", error);
        });
    };
  return (
    <div className="min-h-screen flex items-center flex-col py-30">
      <img
        src="/images/bgPattern.png"
        className="opacity-2 fixed top-0 left-0 z-1 "
      />
      {/*main text section goes here*/}
      <div className="text-center max-w-xl z-10 mb-20">
        <h1 className="text-primaryText text-5xl font-semibold tracking-tighter">
          Events You Cant Miss
        </h1>
        <p className="text-secondaryText">
          Join us for an unforgetable experience
        </p>
        <button
          className="bg-secondaryText px-8 py-2 rounded-full mt-3 font-bold"
          onClick={() => { callapi();
          }}
        >
          Browse Now
        </button>
      </div>

      {/* all the event content goes here */}
      <div className="z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-[80%] gap-5">
        {eventData.map((item, index) => (
          <EventCard
            key={index}
            eventName={item.eventName}
            miniInfo={item.miniInfo}
            date={item.date}
            time={item.time}
          />
        ))}
      </div>
    </div>
  );
};

export default EventsPage;
