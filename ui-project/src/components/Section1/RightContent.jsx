import React from 'react'
import "remixicon/fonts/remixicon.css";
import RightCard from './RightCard';


const RightContent = (props) => {
  console.log(props);
  return (
    <div className="h-full flex flex-nowrap gap-5 shrink-0 overflow-x-auto p-4 w-2/3 bg-blue-200 rounded-3xl">
     {props.users.map(function(elem,idx){

      return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag}/>
     })}
    </div>
  );
}

export default RightContent
