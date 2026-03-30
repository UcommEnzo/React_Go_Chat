import { getMessages } from './../../api/index';
import { createSlice } from '@reduxjs/toolkit'
import type { SerializedError } from '@reduxjs/toolkit'
import { actionGetMessages } from './actions'
import type { DbMessagesType } from '../types/types'
import type { AxiosError } from 'axios';


export interface MessagesState {
  fetchingMessages: boolean
  messagesError: SerializedError

  isMsgEnds: boolean
  messages: DbMessagesType[]
}

const initialState: MessagesState = {
  fetchingMessages: false,
  messagesError: {
    name: "",
    message: "",
    stack: "",
    code: "",
  },
  isMsgEnds: false,
  messages: [],
}

export const messagesSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(actionGetMessages.pending, (state) => {
        state.fetchingMessages = true
      })
      .addCase(actionGetMessages.fulfilled, (state, action) => {
        state.isMsgEnds = action.payload?.length < 10
        state.messages = action.payload
        state.fetchingMessages = false
      })
      .addCase(actionGetMessages.rejected, (state, action) => {
        state.fetchingMessages = false
        state.messagesError = action.error
      })

  },
})

//export const { increment, decrement, incrementByAmount } = userSlice.actions

export default messagesSlice.reducer