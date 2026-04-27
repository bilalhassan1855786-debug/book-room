import { Room } from './room'

export type Booking = {
  id: string
  room: Room
  customerName: string
  phone: string
  from: string
  to: string
}