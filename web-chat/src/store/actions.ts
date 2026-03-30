import { createAsyncThunk } from "@reduxjs/toolkit"
import type { PayloadGetMessages, PayloadSign } from "../types/types";
import axios, { AxiosError } from "axios";
import { getMessages } from "../../api";

export const actionSignIn = createAsyncThunk(
  'user/actionSignIn',
  async (payload: PayloadSign, {rejectWithValue}) => {
    const payloadString = JSON.stringify(payload)
    try {
      const response = await axios.post(
        "http://localhost:8080/signin",
        payloadString,
        {headers: {
          'Content-Type': 'application/json'
        }});
      return response?.data
    } catch (error) {
      if (error instanceof AxiosError) {
        const messagesError = {
          code: error.response?.data.code,
          message: error.response?.data.message
        }
        return rejectWithValue(messagesError)
      }
    }
  },
)

export const actionSignUp = createAsyncThunk(
  'user/actionSignUp',
  async (payload: PayloadSign, {rejectWithValue}) => {
    const payloadString = JSON.stringify(payload)
    try {
      const response = await axios.post(
      "http://localhost:8080/signup",
      payloadString,
      {headers: {
        'Content-Type': 'application/json'
      }});
      return response?.data
    } catch (error) {
      if (error instanceof AxiosError) {
        const messagesError = {
          code: error.response?.data.code,
          message: error.response?.data.message
        }
        return rejectWithValue(messagesError)
      }
      //console.error("actionSignUp error: ", error);
    }
  },
)

export const actionGetMessages = createAsyncThunk(
  'mesages/actionGetMessages',
  async (payload: PayloadGetMessages, thunkAPI) => {
    try {
      const response = await getMessages(payload)
      return response?.data
    } catch (error) {
      console.error("actionSignIn error: ", error);
    }
  },
)