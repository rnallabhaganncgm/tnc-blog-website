import RelatedEventCard from "./related-event-card";

interface RelatedEvent {
  image: string;
  title: string;
  date: string;
  location: string;
  href: string;
}

interface RelatedEventsGridProps {
  events: RelatedEvent[];
}

const RelatedEventsGrid = ({ events }: RelatedEventsGridProps) => {
  return (
    <div className="">
      <p className="uppercase text-xs/[1rem] text-primary tracking-[0.075rem]">
        Discover More
      </p>

      <h2 className="text-base/normal  text-foreground mt-4">
        Related Events
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {events.map((event, index) => (
          <RelatedEventCard
            key={index}
            {...event}
          />
        ))}
      </div>
    </div>
  );
};

export default RelatedEventsGrid;
