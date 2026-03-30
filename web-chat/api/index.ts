import axios, { AxiosError } from "axios";
import type { ConnectArgType } from "../src/types/types";

const wsURI = "ws://localhost:8080/ws"
//let socket = new WebSocket(wsURI);
let socket: WebSocket


export let connect = ({user, cb}: ConnectArgType) => {

  if (socket?.onopen == null || socket?.onmessage == null) {
    socket = new WebSocket(wsURI);
  }

  console.log("Attempting Connection...");

  socket.onopen = () => {
    socket.send(JSON.stringify(user))
    console.log("Successfully Connected");
  };

  socket.onmessage = (msg) => {
    const message = JSON.parse(msg.data)
    cb(message)
  };

  socket.onclose = (event) => {
    socket.send(JSON.stringify(user))
    console.log("Socket Closed Connection: ", event);
  };

  socket.onerror = (error) => {
    console.log("Socket Error: ", error);
  };
};

export let sendMsg = (name: string, id: number, msgBody: string, send_at: string) => {
  console.log("---===---", send_at)
  const payload = JSON.stringify({id, name, msgBody, send_at})
  socket.send(payload);
};

// export let signUp = async(payload: any) => {
//   try {
//     const response = await axios.post(
//       "http://localhost:8080/signup",
//       payload,
//       {headers: {
//         'Content-Type': 'application/json'
//       }});
//     return response
//   } catch (error) {
//     console.error(error);
//   }
// }

// export let signIn = async(payload: any) => {
//   const payloadString = JSON.stringify(payload)
//   try {
//     const response = await axios.post(
//       "http://localhost:8080/signin",
//       payloadString,
//       {headers: {
//         'Content-Type': 'application/json'
//       }});
//     return response
//   } catch (error) {
//     if (error instanceof AxiosError) {
//     const qwe = JSON.stringify(error?.response?.data)
//     throw new Error(qwe)
//     }
//   }
// }

export let getMessages = async(payload: any) => {
  const payloadString = JSON.stringify(payload)
  try {
    const response = await axios.post(
      "http://localhost:8080/messages",
      payloadString,
      {headers: {
        'Content-Type': 'application/json'
      }});
    return response
  } catch (error) {
    console.error(error);
  }
}