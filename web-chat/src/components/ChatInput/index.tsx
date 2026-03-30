import React from "react";
import { Input, Space, Button } from 'antd';
import { SendOutlined } from '@ant-design/icons';
import "./index.scss";

interface ChildProps {
  value: string
  setValue: any
  handleSendMsg: React.MouseEventHandler
  onPressEnter: React.KeyboardEventHandler
  isLogedIn: boolean
}


const { TextArea } = Input;

const ChatInput: React.FC<ChildProps> = ({value, setValue, handleSendMsg, onPressEnter, isLogedIn}) => {
  
  const handleOnChange = (e: React.ChangeEvent<HTMLTextAreaElement, HTMLTextAreaElement>) => {
    setValue(e.target.value)
  }

  return (
      <div className="ChatInput">
        <TextArea
          className="TextArea"
          rows={2}
          onChange={handleOnChange}
          value={value}
          onPressEnter={onPressEnter}
          disabled={!isLogedIn}
        />
        <div className="InputButton">
          <Button onClick={handleSendMsg} disabled={!isLogedIn}><SendOutlined /></Button>
        </div>
      </div>
  )
}

export default ChatInput;