'use client'
import { useEffect, useState } from 'react'
import { Room } from '@/types/room'
import { Booking } from '@/types/booking'

export default function Dashboard() {
  const [rooms, setRooms] = useState<Room[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])

  useEffect(() => {
    setRooms(JSON.parse(localStorage.getItem('rooms') || '[]'))
    setBookings(JSON.parse(localStorage.getItem('bookings') || '[]'))
  }, [])

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">Hotel Dashboard</h1>
      <div className="bg-white shadow p-6 rounded">
        <p>Total Rooms: {rooms.length}</p>
        <p>Total Bookings: {bookings.length}</p>
      </div>
    </main>
  )
}