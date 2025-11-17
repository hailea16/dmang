import React, { useState } from "react";
import {
  Calendar as BigCalendar,
  dateFnsLocalizer,
} from "react-big-calendar";

import { format, parse, startOfWeek, getDay } from "date-fns";
import enUS from "date-fns/locale/en-US";

import "react-big-calendar/lib/css/react-big-calendar.css";

const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse: (dateString, formatString, backupDate) =>
    parse(dateString, formatString, backupDate),
  startOfWeek,
  getDay,
  locales,
});

export const CalendarPage = ({ events, setEvents }) => {
  const [newEvent, setNewEvent] = useState({
    title: "",
    start: "",
    end: "",
  });

  const addEvent = () => {
    if (!newEvent.title || !newEvent.start || !newEvent.end) {
      alert("Please fill every field");
      return;
    }

    const eventToAdd = {
      id: events.length + 1,
      title: newEvent.title,
      start: new Date(newEvent.start),
      end: new Date(newEvent.end),
    };

    setEvents([...events, eventToAdd]);

    setNewEvent({ title: "", start: "", end: "" });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Calendar Section */}
      <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-4">
        <BigCalendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 500 }}
        />
      </div>

      {/* Form Section */}
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <h3 className="font-bold mb-3 text-lg">Add Event</h3>

        <input
          placeholder="Title"
          className="w-full px-3 py-2 rounded-lg border mb-2"
          value={newEvent.title}
          onChange={(e) =>
            setNewEvent((prev) => ({ ...prev, title: e.target.value }))
          }
        />

        <label className="text-sm text-gray-700">Start Date & Time</label>
        <input
          type="datetime-local"
          className="w-full px-3 py-2 rounded-lg border mb-2"
          value={newEvent.start}
          onChange={(e) =>
            setNewEvent((prev) => ({ ...prev, start: e.target.value }))
          }
        />

        <label className="text-sm text-gray-700">End Date & Time</label>
        <input
          type="datetime-local"
          className="w-full px-3 py-2 rounded-lg border mb-2"
          value={newEvent.end}
          onChange={(e) =>
            setNewEvent((prev) => ({ ...prev, end: e.target.value }))
          }
        />

        <button
          onClick={addEvent}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg w-full mt-2"
        >
          Add Event
        </button>
      </div>
    </div>
  );
};
