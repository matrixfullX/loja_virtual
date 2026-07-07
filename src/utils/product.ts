import type {ReactNode} from "react"

export type PropsProduct = {
  id: number
  img: string
  title: string
  description: string
}

export type ListProducts = {
  products?: PropsProduct[]
  children: ReactNode
}