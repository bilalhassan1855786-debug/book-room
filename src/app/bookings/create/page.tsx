'use client'

import { useEffect, useState } from 'react'
import { Room } from '@/types/room'
import { Booking } from '@/types/booking'
import { useRouter } from 'next/navigation'

export default function CreateBookingPage() {
  const router = useRouter()

  const [rooms, setRooms] = useState<Room[]>([])
  const [selectedRoomId, setSelectedRoomId] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')

  useEffect(() => {
    const stored = localStorage.getItem('rooms')
    if (stored) setRooms(JSON.parse(stored))
  }, [])

  const isRoomAvailable = (roomId: string, fromDate: string, toDate: string) => {
    const bookings: Booking[] = JSON.parse(
      localStorage.getItem('bookings') || '[]'
    )

    return !bookings.some((b) => {
      if (b.room.id !== roomId) return false

      const bookedFrom = new Date(b.from)
      const bookedTo = new Date(b.to)
      const newFrom = new Date(fromDate)
      const newTo = new Date(toDate)

      return newFrom <= bookedTo && newTo >= bookedFrom
    })
  }

  const createBooking = () => {
    if (!selectedRoomId || !customerName || !phone || !from || !to) {
      alert('Fill all fields')
      return
    }

    if (new Date(from) > new Date(to)) {
      alert('Invalid date range')
      return
    }

    const available = isRoomAvailable(selectedRoomId, from, to)

    if (!available) {
      alert('Room already booked for selected dates')
      return
    }

    const room = rooms.find((r) => r.id === selectedRoomId)!

    const newBooking: Booking = {
      id: Date.now().toString(),
      room,
      customerName,
      phone,
      from,
      to,
    }

    const oldBookings: Booking[] = JSON.parse(
      localStorage.getItem('bookings') || '[]'
    )

    localStorage.setItem(
      'bookings',
      JSON.stringify([...oldBookings, newBooking])
    )

    alert('Booking Created!')
    router.push('/bookings')
  }

  return (
    <main className="p-10 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Create Booking</h1>

      <select
        className="border p-2 w-full mb-3"
        value={selectedRoomId}
        onChange={(e) => setSelectedRoomId(e.target.value)}
      >
        <option value="">Select Room</option>
        {rooms.map((r) => (
          <option key={r.id} value={r.id}>
            {r.title} - Rs {r.price}
          </option>
        ))}
      </select>

      <input
        placeholder="Customer Name"
        className="border p-2 w-full mb-3"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />

      <input
        placeholder="Phone Number"
        className="border p-2 w-full mb-3"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        type="date"
        className="border p-2 w-full mb-3"
        value={from}
        onChange={(e) => setFrom(e.target.value)}
      />

      <input
        type="date"
        className="border p-2 w-full mb-3"
        value={to}
        onChange={(e) => setTo(e.target.value)}
      />

      <button
        onClick={createBooking}
        className="bg-black text-white px-6 py-2 rounded w-full"
      >
        Confirm Booking
      </button>
    </main>
  )
}