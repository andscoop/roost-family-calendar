// Hardcoded sample data for the prototype. Generic names only.
// Times are "HH:MM" local; the real version will come from the Google Calendar API.
export const people = {
  a: { name: 'Parent A', color: '#0a84ff' },
  b: { name: 'Parent B', color: '#30d158' },
  c: { name: 'Kid 1', color: '#ff9f0a' },
  d: { name: 'Kid 2', color: '#bf5af2' },
  all: { name: 'Family', color: '#8e8e93' },
};

export const events = [
  { id: '1', title: 'School holiday', allDay: true, who: 'all' },
  { id: '2', title: 'Trash day', allDay: true, who: 'b' },
  { id: '3', title: 'School drop-off', start: '08:15', end: '08:45', who: 'a' },
  { id: '4', title: 'Team stand-up', start: '09:30', end: '10:00', who: 'b', place: 'Video call' },
  { id: '5', title: 'Dentist', start: '11:00', end: '12:00', who: 'c', place: 'Main Street' },
  { id: '6', title: 'Lunch with a friend', start: '12:30', end: '13:30', who: 'a' },
  { id: '7', title: 'Piano lesson', start: '15:30', end: '16:15', who: 'd', place: 'Music school' },
  { id: '8', title: 'Soccer practice', start: '17:00', end: '18:30', who: 'c', place: 'Field 2' },
  { id: '9', title: 'Family dinner', start: '18:45', end: '20:00', who: 'all' },
  { id: '10', title: 'Parent-teacher call', start: '20:30', end: '21:00', who: 'b' },
];
