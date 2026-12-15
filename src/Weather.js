

const Weather = ({ temperature }) => {
  return (
    <p>
      {temperature > 20 ? "На вулиці тепло" : "На вулиці прохолодно"}
    </p>
  );
};

const WeatherApp = () => (
  <div>
    <Weather temperature={25} />
    <Weather temperature={15} />
  </div>
);

export default WeatherApp;