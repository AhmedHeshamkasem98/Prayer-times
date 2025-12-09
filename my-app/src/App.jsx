import { useEffect, useState } from "react";
import Player from "../../component/player";
function App() {
  const [playerTimes, setPlayerTimes] = useState({});
  const [dateTime, setDateTime] = useState("");
  const [city, setCity] = useState("Cairo");
  const cities = [
    { name: "القاهره", value: "cairo" },
    { name: "الإسكندرية", value: "Alexandria" },
    { name: "الفيوم", value: "Fayoum" },
    { name: "الجيزه", value: "ciza" },
    { name: "المنصوره", value: "Mansoura" },
  ];

  useEffect(() => {
    const fetchplayerTimes = async () => {
      try {
        const response = await fetch(
          `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Eg`
        );
        const data_Player = await response.json();

        setPlayerTimes(data_Player.data.timings);
        setDateTime(data_Player.data.date.gregorian.date);

        console.log(data_Player.data.date.gregorian.date);
      } catch (error) {
        console.error(error);
      }
    };

    fetchplayerTimes();
  }, [city]);

  const formatTimes = (time) => {
    if (!time) {
      return "00:00";
    }
    let [hours, minutes] = time.split(":").map(Number);
    const perd = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${perd}`;
  };
  return (
    <section>
      <div className="container">
        <div className="top_sec">
          <div className="city">
            <h3>المدينه</h3>

            <select name="" id="" onChange={(e) => setCity(e.target.value)}>
              {cities.map((city_obj) => (
                <option key={city_obj.value} value={city_obj.value}>
                  {city_obj.name}
                </option>
              ))}
            </select>
          </div>

          <div className="date">
            <h3>التاريخ</h3>
            <h4>{dateTime}</h4>
          </div>
        </div>

        <Player name="الفجر" time={formatTimes(playerTimes.Fajr)} />
        <Player name="الظهر" time={formatTimes(playerTimes.Dhuhr)} />
        <Player name="العصر" time={formatTimes(playerTimes.Asr)} />
        <Player name="المغرب" time={formatTimes(playerTimes.Maghrib)} />
        <Player name="العشاء" time={formatTimes(playerTimes.Isha)} />
      </div>
    </section>
  );
}
export default App;
