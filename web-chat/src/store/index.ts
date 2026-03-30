import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userSlice'
import messagesReducer from './messageSlice'
import { useDispatch } from 'react-redux'

export const store = configureStore({
  reducer: {
    user: userReducer,
    messages: messagesReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
type AppDispatch = typeof store.dispatch
export const useAppDispatch = () => useDispatch<AppDispatch>();