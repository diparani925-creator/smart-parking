// App.js
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [slots, setSlots] = useState([]);
  const [slotNumber, setSlotNumber] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');

  const backendUrl = 'http://localhost:3000/api/parking';

  useEffect(() => {
    fetchSlots();
  }, []);

  const fetchSlots = async () => {
    const response = await axios.get(backendUrl);
    setSlots(response.data);
  };

  const bookSlot = async () => {
    const response = await axios.post(`${backendUrl}/book`, { slotNumber, vehicleNumber });
    alert(response.data.message);
    fetchSlots();
  };

  return (
    <div>
      <h2>Parking Slots</h2>
      <ul>
        {slots.map(slot => (
          <li key={slot.slotNumber}>
            Slot {slot.slotNumber} - {slot.isOccupied ? 'Occupied' : 'Free'}
          </li>
        ))}
      </ul>

      <input type="number" value={slotNumber} onChange={e => setSlotNumber(e.target.value)} placeholder="Slot Number" />
      <input type="text" value={vehicleNumber} onChange={e => setVehicleNumber(e.target.value)} placeholder="Vehicle Number" />
      <button onClick={bookSlot}>Book Slot</button>
    </div>
  );
}

export default App;