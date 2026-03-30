import React, { useEffect, useMemo, useState } from "react";
import "./index.scss";
import type { ChatMessageType, MessageProps } from "../../types/types";

const Message: React.FC<MessageProps> = ({msg}) => {

  const [message, setMessage] = useState<ChatMessageType>()

    const generateUserColor = (username: string) => {
      let hash = 0;
      for (let i = 0; i < username.length; i++) {
        hash = username.charCodeAt(i) + ((hash << 15) - hash);
      }
      const hue = hash % 360;
      const saturation = 60;
      const lightness = 50;

      return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    };

  const userColor = useMemo(() => generateUserColor(message?.name || ""), [message?.name]);

  useEffect(() => {
    setMessage(msg)
  }, [msg])

  return (
    <div className="MessageWrap" >
      <p className="UserName" style={{color: userColor}}>
        {message?.name + ":"}
      </p>
      &nbsp;
      <p className="UserMessage">
        {message?.msgBody}
      </p>
    </div>
  )
}

export default Message;