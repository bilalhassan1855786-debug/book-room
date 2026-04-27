'use client'

import { useEffect, useState } from 'react'

type Room = {
  id: string
  title: string
  type: string
  price: number
  capacity: number
  image: string
}

export default function BookingPage() {
  const [rooms, setRooms] = useState<Room[]>([])
  const [selectedRoom, setSelectedRoom] = useState<string>('')

  useEffect(() => {
    const stored = localStorage.getItem('rooms')
    if (stored) {
      setRooms(JSON.parse(stored))
    }
  }, [])

  const bookRoom = () => {
    alert('Room booked!')
  }

  return (
    <main className="p-10 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Book a Room</h1>

      <select
        className="border p-2 w-full mb-4"
        value={selectedRoom}
        onChange={(e) => setSelectedRoom(e.target.value)}
      >
        <option value="">Select Room</option>

        {rooms.map((room) => (
          <option key={room.id} value={room.id}>
            {room.title} - Rs {room.price}
          </option>
        ))}
      </select>

      <button
        onClick={bookRoom}
        className="bg-black text-white px-6 py-2 rounded w-full"
      >
        Book Now
      </button>
    </main>
  )
}