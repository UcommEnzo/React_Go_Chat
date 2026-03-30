import type { Axios, AxiosError } from "axios"

export type ChatMessageType = {
  id: number
  name: string
  msgBody: string
  msgId?: number
  send_at: string
}

export type DbMessagesType = {
  Fromuid: number
  Fromuname: string
  Id: number
  Messagetext: string
  Send_at: string
}

export interface ChatHistoryProps {
  chatHistory: ChatMessageType[]
}

export interface MessageProps {
  msg: ChatMessageType
}

export type SignPageType = {
  isLoginModal?: boolean
}

export type LoginPageType = {
  isLoginModal: boolean
  setIsLoginModal: Function
  setModalOpen: Function
}

export type PayloadSign = {
  name: string
  password: string
}

export type UserType = {
  id: number | null
  name: string
}

export type ConnectArgType = {
  user: UserType
  cb: Function
}

export type PayloadGetMessages = {
  limit: number
  offset: number
}
