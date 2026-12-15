const HwApp = () => {
  // 2. Змінна з іменем
  const myName = "Олена";

  // 6. Об'єкт з даними посилання
  const favoriteSite = {
    name: "Google",
    url: "https://www.google.com/",
  };

  // 7. Дві змінні з числами
  const a = 7;
  const b = 3;

  // 8. Масив кольорів
  const colors = ["Червоний", "Синій", "Зелений"];

  return (
    <div className="App">
      {/* 3. h1 з іменем через фігурні дужки */}
      <h1>Привіт, {myName}!</h1>

      {/* 4. p з привітанням */}
      <p>Ласкаво просимо до нашого сайту!</p>

      {/* 5. Зображення з src та alt через фігурні дужки */}
      <img
        src="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?w=400"
        alt="Смачні тако"
        width="400"
      />

      {/* 6. Посилання з об'єкта */}
      <p>
        Мій улюблений сайт:{' '}
        <a href={favoriteSite.url} target="_blank" rel="noopener noreferrer">
          {favoriteSite.name}
        </a>
      </p>

      {/* 7. Сума чисел */}
      <p>
        Сума {a} і {b} дорівнює {a + b}
      </p>

      {/* 8. Список кольорів через map */}
      <ul>
        {colors.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
      </ul>
    </div>
  );
}

export default HwApp;