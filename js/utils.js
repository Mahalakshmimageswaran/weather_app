export const addZero = i => (i < 10 ? "0" + i : i);

export const getTime = todayDate =>
  `${addZero(todayDate.getHours())}:${addZero(todayDate.getMinutes())}`;

export const dateManage = dateArg => {
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  return `${dateArg.getDate()} ${months[dateArg.getMonth()]} (${days[dateArg.getDay()]}) , ${dateArg.getFullYear()}`;
};

export const getIconClass = status => {
  const icons = {
    Rain: 'fas fa-cloud-showers-heavy',
    Clouds: 'fas fa-cloud',
    Clear: 'fas fa-cloud-sun',
    Snow: 'fas fa-snowman',
    Sunny: 'fas fa-sun',
    Mist: 'fas fa-smog',
    Thunderstorm: 'fas fa-thunderstorm',
    Drizzle: 'fas fa-thunderstorm'
  };
  return icons[status] || 'fas fa-cloud-sun';
};
