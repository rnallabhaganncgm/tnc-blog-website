"use client";

interface Timestamp {
  time: string;
  description: string;
}

const timestamps: Timestamp[] = [
  { time: "00:00", description: "Introduction and market overview" },
  { time: "05:30", description: "SEC approval process breakdown" },
  { time: "15:45", description: "First week trading analysis" },
  { time: "26:20", description: "Institutional vs retail implications" },
  { time: "35:10", description: "What's next for crypto ETFs" },
  { time: "40:00", description: "Closing thoughts and takeaways" },
];

export const TimestampsSection = () => {
  const handleTimestampClick = (time: string) => {
    // Convert timestamp to seconds and seek audio
    const [minutes, seconds] = time.split(":").map(Number);
    const totalSeconds = minutes * 60 + seconds;
    console.log("Seeking to:", totalSeconds);
    // You can emit an event or use a context to control the audio player
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Timestamps</h2>
      <div className="space-y-3">
        {timestamps.map((timestamp, index) => (
          <button
            key={index}
            onClick={() => handleTimestampClick(timestamp.time)}
            className="flex items-start gap-3 w-full text-left p-3 rounded-lg hover:bg-secondary/50 transition-colors group"
          >
            <span className="text-primary font-mono font-semibold text-sm group-hover:underline flex-shrink-0">
              {timestamp.time}
            </span>
            <span className="text-muted-foreground text-sm">
              {timestamp.description}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
