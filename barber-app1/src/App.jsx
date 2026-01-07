import { useState, useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "./index.css";


mapboxgl.accessToken = "pk.eyJ1Ijoidmluc2VudHRpMzciLCJhIjoiY21rMm1vdzN6MG0xNjNmcXltcWhsdTJzMSJ9.1NkWfamhexV9Li7P046dBg";

function App() {
  const [barbers] = useState([
    { id: 1, name: "Fresh Fades", address: "Helsinki", lat: 60.17, lng: 24.94 },
    { id: 2, name: "Trim & Go", address: "Espoo", lat: 60.20, lng: 24.66 },
    { id: 3, name: "Hair Masters", address: "Tampere", lat: 61.50, lng: 23.77 },
  ]);

  const mapContainerRef = useRef(null);

  useEffect(() => {
    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/streets-v11",
      center: [24.94, 60.17],
      zoom: 5,
    });

    barbers.forEach(barber => {
      new mapboxgl.Marker()
        .setLngLat([barber.lng, barber.lat])
        .setPopup(new mapboxgl.Popup().setText(`${barber.name} - ${barber.address}`))
        .addTo(map);
    });

    return () => map.remove();
  }, [barbers]);

  return (
    <div>
      <h1>Parturiajanvaraus</h1>

      {barbers.map(barber => (
        <div key={barber.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h3>{barber.name}</h3>
          <p>{barber.address}</p>
          <button>Varaa aika</button>
        </div>
      ))}

      <div ref={mapContainerRef} style={{ width: "100%", height: "400px", marginTop: "20px" }}></div>
    </div>
  );
}

export default App;

