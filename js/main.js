const searchInput = document.getElementById("searchInput");
const weatherContainer = document.getElementById("weatherContainer");
const cityTitle = document.getElementById("cityTitle");

// ✅ الدالة الأساسية لجلب الطقس
async function getWeather(city = "Cairo") {
  const apiKey = "77d1d44ecfa54cbfb9e185844250711"; 
  const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`;

  try {
    const response = await fetch(url);

    // ✅ لو المدينة غلط
    if (!response.ok) {
      weatherContainer.innerHTML = `<p class="text-center text-danger mt-4">City not found! Please try again.</p>`;
      cityTitle.textContent = "";
      return;
    }

    const data = await response.json();
    displayWeather(data);

  } catch (error) {
    console.error(error);
    weatherContainer.innerHTML = `<p class="text-center text-warning mt-4">Something went wrong. Please try again later.</p>`;
  }
}

// ✅ دالة عرض البيانات
function displayWeather(data) {
  const days = data.forecast.forecastday;
  const locationName = data.location.name;

  // عرض اسم المدينة والتاريخ
  const todayDate = new Date().toDateString();
  cityTitle.innerHTML = `Weather in <span class="text-info">${locationName}</span> – ${todayDate}`;

  // تنظيف الكروت القديمة
  weatherContainer.innerHTML = "";

  // عرض كروت الأيام
  days.forEach(day => {
    const date = new Date(day.date);
    const dayName = date.toLocaleDateString("en-US", { weekday: "long" });

    weatherContainer.innerHTML += `
      <div class="col-lg-4 col-md-6">
        <div class="weather-card">
          <div class="day-header">${dayName}</div>
          <img src="https:${day.day.condition.icon}" width="70" alt="${day.day.condition.text}">
          <h3>${day.day.avgtemp_c}°C</h3>
          <p>${day.day.condition.text}</p>
        </div>
      </div>
    `;
  });
}

// ✅ عند الكتابة في الـ input
searchInput.addEventListener("keyup", () => {
  const city = searchInput.value.trim();
  if (city.length > 2) {
    getWeather(city);
  }
});

// ✅ محاولة تحديد موقع المستخدم تلقائيًا
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      getWeather(`${latitude},${longitude}`);
    },
    () => {
      // لو المستخدم رفض تحديد الموقع
      getWeather();
    }
  );
} else {
  getWeather();
}
