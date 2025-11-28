import { useState } from 'react'
import './App.css'
import EventModal from './components/EventModal'

const events = [
  {
    id: 1,
    title: 'Data mining',
    date: 'Dec 04, 2025',
    time: '10:00 AM',
    description:
      'Data mining is the process of finding anomalies in large data and finding the best path.'
  },
  {
    id: 2,
    title: 'Front end development',
    date: 'Dec 09, 2025',
    time: '02:30 PM',
    description:
      'Front end frame works is a course that is used to create a app,react projects for events and any other events.'
  },
]

function App() {
  const [selectedEvent, setSelectedEvent] = useState(null)

  const handleOpen = (event) => setSelectedEvent(event)
  const handleClose = () => setSelectedEvent(null)

  return (
    <div className="app">
      <header className="app-header">
        <p className="eyebrow">Portal · Upcoming Events</p>
        <h1>Event remainder</h1>
        
      </header>

      <section className="event-grid">
        {events.map((event) => (
          <article
            key={event.id}
            className="event-card"
            onClick={() => handleOpen(event)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleOpen(event)}
          >
            <span className="event-category">{event.category}</span>
            <h2>{event.title}</h2>
            <p className="event-meta">
              {event.date} · {event.time}
            </p>
            <p className="event-location">{event.location}</p>
            <p className="event-about">{event.about}</p>
          </article>
        ))}
      </section>

      <EventModal event={selectedEvent} onClose={handleClose} />
    </div>
  )
}

export default App
