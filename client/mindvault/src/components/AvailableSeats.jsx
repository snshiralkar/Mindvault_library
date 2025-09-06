import { useState } from "react";

const AvailableSeats = () => {
  const [seats] = useState([
    { id: 1, branch: "Karvenagar", seatNo: "K01", status: "available" },
    { id: 2, branch: "Karvenagar", seatNo: "K02", status: "booked" },
    { id: 3, branch: "Nigdi", seatNo: "N01", status: "available" },
    { id: 4, branch: "Nigdi", seatNo: "N02", status: "booked" },
  ]);

  const grouped = seats.reduce((acc, seat) => {
    acc[seat.branch] = acc[seat.branch] || [];
    acc[seat.branch].push(seat);
    return acc;
  }, {});

  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold text-center mb-8">Available Seats</h1>
      {Object.keys(grouped).map((branch) => (
        <div key={branch} className="mb-10">
          <h2 className="text-xl font-semibold mb-3">{branch} Branch</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {grouped[branch].map((seat) => (
              <div
                key={seat.id}
                className={`border p-4 rounded-lg shadow-md text-center font-semibold ${
                  seat.status === "available"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                <p className="text-lg">{seat.seatNo}</p>
                <p className="text-sm">
                  {seat.status === "available" ? "Available" : "Booked"}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AvailableSeats;
