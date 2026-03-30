import { createContext, useState, useContext } from 'react';

const AppContext = createContext();

const initialEvents = [
  { 
    id: 1, 
    title: 'Annual Tech Symposium', 
    club: 'Infinitus', 
    date: '2024-10-15', 
    time: '10:00 AM',
    departments: 'CSE, IT, AI&DS',
    years: '2nd, 3rd, 4th',
    status: 'Active', 
    participants: [
      { id: 101, name: 'John Doe', rollNo: '21CS001', department: 'CSE' },
      { id: 102, name: 'Jane Smith', rollNo: '21IT045', department: 'IT' }
    ] 
  },
  { 
    id: 2, 
    title: 'Canvas & Coffee', 
    club: 'Artist League', 
    date: '2024-10-20', 
    time: '04:00 PM',
    departments: 'All Departments',
    years: 'All Years',
    status: 'Active', 
    participants: [
      { id: 201, name: 'Emily Clark', rollNo: '22EE012', department: 'EEE' }
    ] 
  },
];

export const AppProvider = ({ children }) => {
  const [events, setEvents] = useState(initialEvents);
  const [joinedClubs, setJoinedClubs] = useState([]);

  const addEvent = (newEvent) => {
    setEvents([...events, { 
      ...newEvent, 
      id: Date.now(), 
      participants: [], 
      status: 'Active',
      club: 'Infinitus' // Mocking logged-in club
    }]);
  };

  const updateEvent = (id, updatedEvent) => {
    setEvents(events.map(e => e.id === id ? { ...e, ...updatedEvent } : e));
  };

  const registerForEvent = (eventId, studentData) => {
    setEvents(events.map(e => {
      if (e.id === eventId) {
        return { 
          ...e, 
          participants: [...e.participants, { ...studentData, id: Date.now() }] 
        };
      }
      return e;
    }));
  };

  const joinClub = (clubId) => {
    if (!joinedClubs.includes(clubId)) {
      setJoinedClubs([...joinedClubs, clubId]);
    }
  };

  return (
    <AppContext.Provider value={{ events, joinedClubs, addEvent, updateEvent, registerForEvent, joinClub }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
