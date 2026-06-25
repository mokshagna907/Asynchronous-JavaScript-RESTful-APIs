const API_KEY='YOUR_API_KEY';
const btn=document.getElementById('search');
btn.onclick=async()=>{
 const city=document.getElementById('city').value.trim();
 const out=document.getElementById('weather');
 const err=document.getElementById('error');
 out.innerHTML='';err.textContent='';
 if(!city){err.textContent='Please enter a city.';return;}
 try{
  const res=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`);
  if(!res.ok) throw new Error('City not found or network error');
  const d=await res.json();
  out.innerHTML=`<div class='card'>
  <h2>${d.name}, ${d.sys.country}</h2>
  <p>🌡 Temperature: ${d.main.temp} °C</p>
  <p>💧 Humidity: ${d.main.humidity}%</p>
  <p>💨 Wind: ${d.wind.speed} m/s</p>
  <p>☁ Weather: ${d.weather[0].main} - ${d.weather[0].description}</p>
  </div>`;
 }catch(e){err.textContent=e.message;}
};