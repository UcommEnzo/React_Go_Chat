import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction, SerializedError } from '@reduxjs/toolkit'
import { actionSignIn, actionSignUp } from './actions'


export interface UserState {
  fetchingSignIn: boolean
  signInError: SerializedError
  fetchingSignUp: boolean
  signUpError: SerializedError

  id: number | null
  name: string
  token: string
  isLogedIn: boolean
}

const initialState: UserState = {
  fetchingSignIn: false,
  signInError: {
    name: "",
    message: "",
    stack: "",
    code: ""
  },
  fetchingSignUp: false,
  signUpError: {
    name: "",
    message: "",
    stack: "",
    code: ""
  },

  id: null,
  name: "",
  token: '',
  isLogedIn: false
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(actionSignIn.pending, (state) => {
        state.fetchingSignIn = true
      })
      .addCase(actionSignIn.fulfilled, (state, action) => {
        state.id = action.payload.Id
        state.name = action.payload.Name
        state.isLogedIn = action.payload.Id && action.payload.Name
        state.signInError = initialState.signInError
        state.fetchingSignIn = false
      })
      .addCase(actionSignIn.rejected, (state, action) => {
        state.fetchingSignIn = false
        state.signInError = action.payload as SerializedError
      })

      .addCase(actionSignUp.pending, (state) => {
        state.fetchingSignUp = true
      })
      .addCase(actionSignUp.fulfilled, (state, action) => {
        state.id = action.payload.Id
        state.name = action.payload.Name
        state.token = action.payload.Token
        state.isLogedIn = action.payload.Id && action.payload.Name
        state.signUpError = initialState.signUpError
        state.fetchingSignUp = false
      })
      .addCase(actionSignUp.rejected, (state, action) => {
        state.fetchingSignUp = false
        state.signUpError = action.payload as SerializedError
      })
  },
})

//export const { increment, decrement, incrementByAmount } = userSlice.actions

export default userSlice.reducer