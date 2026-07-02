import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import running from "../../assets/image/running.jpg";
import football from "../../assets/image/football.jpg";
import gym from "../../assets/image/gym.jpg";
import vollyball from "../../assets/image/vollyball.jpg";
import yoga from "../../assets/image/yoga.jpg";
import badmintoon from "../../assets/image/badmintoon.jpg";
import basketball from "../../assets/image/basketball.jpg";
import swimming from "../../assets/image/swimming.jpg";

const sports = [
  { id: 1, title: "Running", image: running },
  { id: 2, title: "Football", image: football },
  { id: 3, title: "Training and Gym", image: gym },
  { id: 4, title: "Vollyball", image: vollyball },
  { id: 5, title: "Yoga", image: yoga },
  { id: 6, title: "Badminton", image: badmintoon },
  { id: 7, title: "Basketball", image: basketball },
  { id: 8, title: "Swimming", image: swimming },
];

export default function ShopBySport() {
  const [startIndex, setStartIndex] = useState(0);
  const [zoomedIndex, setZoomedIndex] = useState(null);

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  const handleNext = () => {
    if (startIndex + 3 < sports.length) {
      setStartIndex(startIndex + 1);
    }
  };

  const toggleZoom = (index) => {
    setZoomedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">SHOP BY SPORT</h2>
        <div className="flex gap-2">
          <button onClick={handlePrev} className="p-2 rounded-full border hover:bg-gray-300">
            <ChevronLeft size={20} />
          </button>
          <button onClick={handleNext} className="p-2 rounded-full border hover:bg-gray-300">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="flex gap-4">
        {sports.slice(startIndex, startIndex + 3).map((sport, index) => (
          <div
            key={sport.id}
            onClick={() => toggleZoom(startIndex + index)}
            className={`relative w-1/3 cursor-pointer rounded-lg overflow-hidden transition-all duration-300 ${
              zoomedIndex === startIndex + index ? "scale-105 z-10" : "scale-100"
            }`}
          >
            <img
              src={sport.image}
              alt={sport.title}
              className={`w-full h-56 object-cover grayscale transition-transform duration-500 ${
                zoomedIndex === startIndex + index ? "scale-110 grayscale-0" : "scale-100"
              }`}
            />
            <span className="absolute bottom-4 left-4 bg-white text-sm px-3 py-1 rounded-full font-medium shadow hover:bg-gray-300">
              {sport.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
