import { Empty, Typography } from 'antd';
import "./index.scss";

const EmptyMessage = () => {

  return (
    <Empty
      className='EmptyPage'
      image={Empty.PRESENTED_IMAGE_DEFAULT}
      styles={{ image: { height: 140 } }}
      style={{margin: 0}}
      description={"Войдите чтобы увидеть сообщения"}
    />
  )
}

export default EmptyMessage