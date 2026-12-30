export function downloadWeddingICS({
  title = 'Vihaan & Anaya — Shubh Vivah',
  description = 'With the blessings of Lord Ganesha, we warmly invite you to celebrate the wedding of Vihaan Kapoor & Anaya Shah at The Oberoi Udaivilas, Udaipur.',
  location = 'The Oberoi Udaivilas, Udaipur, Rajasthan',
  start = '20270213T133000Z',
  end = '20270213T193000Z',
} = {}) {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Shaadi Card//Vihaan and Anaya//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:vihaan-anaya-20270213@shaadicard.local`,
    `DTSTAMP:20261230T120000Z`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'Vihaan-Anaya-Save-The-Date.ics'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
