export const addZero = i => (i < 10 ? "0" + i : i);

export const getTime = d =>
  `${addZero(d.getHours())}:${addZero(d.getMinutes())}`;

export const dateManage = d => {
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  return `${d.getDate()} ${months[d.getMonth()]} (${days[d.getDay()]}) , ${d.getFullYear()}`;
};

export const getIconClass = status => {
  const map = {
    Rain: 'fas fa-cloud-showers-heavy',
    Clouds: 'fas fa-cloud',
    Clear: 'fas fa-cloud-sun',
    Snow: 'fas fa-snowman',
    Sunny: 'fas fa-sun',
    Mist: 'fas fa-smog',
    Thunderstorm: 'fas fa-thunderstorm',
    Drizzle: 'fas fa-thunderstorm'
  };
  return map[status] || 'fas fa-cloud-sun';
};
