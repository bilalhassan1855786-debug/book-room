'use client'
import { useEffect, useState } from 'react'

export default function RoomsPage() {
  const [rooms, setRooms] = useState<any[]>([])

  useEffect(() => {
    const stored = localStorage.getItem('rooms')
    if (stored) setRooms(JSON.parse(stored))
  }, [])

  return (
    <div className="p-10 grid grid-cols-3 gap-6">
      {rooms.map((room) => (
        <div key={room.id} className="border p-4 rounded">
          <img src={room.image} />
          <h2>{room.title}</h2>
          <p>Rs {room.price}</p>
        </div>
      ))}
    </div>
  )
}