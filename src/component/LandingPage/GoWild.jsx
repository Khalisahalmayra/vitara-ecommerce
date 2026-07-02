import React from 'react';

const GoWild = () => {
  return (
    <div className="text-center py-16 px-4 bg-white">
      <h2 className="text-xl font-bold text-black mb-4">GO WILD</h2>
      <p className="text-sm text-black mb-1">Out of breath, heart racing? Or finding your natural rhythm?</p>
      <p className="text-sm text-black mb-1">
        We’re here — ready to support you with whatever you need, whatever your journey looks like.
      </p>
      <p className="text-sm text-black mb-6">
        So get out there, run free, and find the goodness within you. GO WILD.
      </p>
      <div className="flex justify-center space-x-4">
        <button className="bg-black text-white px-6 py-2 text-sm font-semibold hover:opacity-80">
          LEARN MORE
        </button>
        <button className="bg-black text-white px-6 py-2 text-sm font-semibold hover:opacity-80">
          SHOPPING NOW
        </button>
      </div>
    </div>
  );
};

export default GoWild;
