import { useEffect, useState } from 'react'
import { connect, sendMsg } from "../api";
import './App.scss'
import Header from './components/Header';
import ChatHistory from './components/ChatHistory';
import ChatInput from './components/ChatInput';
import { useSelector } from 'react-redux';
import { type RootState } from './store';

const App: React.FC = () => {

  const [inputValue, setInputValue] = useState<string>("")
  const { id, name, isLogedIn } = useSelector((state: RootState) => state.user)


  const handleSendMsg = () => {
    const timeNow = new Date()
    const send_at = new Date(timeNow.getTime() + 10800000).toISOString()
    name && id && sendMsg(name, id, inputValue, send_at)
    setInputValue("")
  }

  return (
    <div className="App">
      <Header/>
      <div className='BodyWrap'>
        <ChatHistory/>
        <ChatInput
          value={inputValue}
          setValue={setInputValue}
          handleSendMsg={handleSendMsg}
          onPressEnter={handleSendMsg}
          isLogedIn={isLogedIn}
        />
      </div>
    </div>
  );
}

export default App
