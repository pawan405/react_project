import React from 'react'
import RightContent from './RightContent';
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className="h-full overflow-hidden relative w-80  rounded-3xl">
      <img
        className="h-full w-full object-cover"
        src={props.img}
        alt=""
      />
      <RightCardContent id={props.id} tag={props.tag}/>
    </div>
  );
}

export default RightCard
