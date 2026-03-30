import "./index.scss";
import type { ChatHistoryProps, ChatMessageType, DbMessagesType } from "../../types/types";
import Message from "../Message";
import type React from "react";
import EmptyMessage from "../Empty";
import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch, type RootState } from "../../store";
import { actionGetMessages } from "../../store/actions";
import { connect } from "../../../api";
import InfiniteScroll from 'react-infinite-scroll-component';


const MessageList: React.FC<ChatHistoryProps> = ({chatHistory}) => {
  const sortMsg = (a:ChatMessageType, b: ChatMessageType) => {
    const dateA = new Date(a.send_at)
    const dateB = new Date(b.send_at)
    return dateA.getTime() - dateB.getTime()
  }

  const chatHistoryParse = useMemo(() => chatHistory?.sort(sortMsg).map((msg: ChatMessageType, idx: number) =>{
    return <Message key={idx} msg={msg}/>
  }
  ), [chatHistory])

  return chatHistoryParse
}


const ChatHistory: React.FC = ({}) => {


  const [chatHistory, setChatHistory] = useState<ChatMessageType[]>([])
  const [offset, setOffset] = useState<number>(0)
  const [limit, setLimit] = useState<number>(10)
  const { id, name, isLogedIn } = useSelector((state: RootState) => state.user)
  const { messages, isMsgEnds, fetchingMessages } = useSelector((state: RootState) => state.messages)
  const dispatch = useAppDispatch()

  const handleChatHistory = (msg: ChatMessageType) => {
    setChatHistory(prevCH => [...prevCH, msg])
  }

  const fetchNextMessages = () => {
    const newOffset = offset + 10
    setOffset(newOffset)
    dispatch(actionGetMessages({limit, offset: newOffset}))
  }

  useEffect(() => {
    const mapedMsg = messages?.map(msg => {
      return {id: msg.Fromuid, name: msg.Fromuname, msgBody: msg.Messagetext, msgId: msg.Id, send_at: msg.Send_at}
    })
    mapedMsg?.length && setChatHistory(prevCH => [...prevCH, ...mapedMsg])
  }, [messages])

  useEffect(() => {
    const user = {
      id, name
    }
    if (isLogedIn) {
      dispatch(actionGetMessages({limit: 10, offset: 0}))
      connect({user, cb: handleChatHistory})
    }
  }, [isLogedIn])
  
  return (
    <div className="ChatHistory">
      <h2>Chat</h2>

     {chatHistory.length
      // ?<div className="ChatWrap">
      //   <MessageList chatHistory={chatHistory}/>
      // </div>
      ?<div
          id="scrollableDiv"
          style={{
            height: "70vh",
            overflow: 'auto',
            display: 'flex',
            flexDirection: 'column-reverse',
          }}
        >
        <InfiniteScroll
          inverse
          dataLength={chatHistory.length}
          next={fetchNextMessages}
          hasMore={!isMsgEnds}
          loader={fetchingMessages ? <h4>Loading...</h4> : <></>}
          scrollableTarget="scrollableDiv"
        >
          <MessageList chatHistory={chatHistory}/>
        </InfiniteScroll>
      </div>
      :<div className="EmptyWrap">
        <EmptyMessage/>
      </div>}
    </div>
  )
}

export default ChatHistory;