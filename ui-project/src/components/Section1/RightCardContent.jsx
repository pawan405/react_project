import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full  p-5 flex flex-col justify-between">
      <h2 className="bg-white text-1xl  font-bold rounded-full h-12 w-12 flex justify-center items-center">
        {props.id+1}
      </h2>
      <div>
        <p className="text-lg leading-normal text-white">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex totam
          placeat magni quae earum eius?
        </p>
        <div>
          <button className="bg-blue-600 text-white font-med px-7 py-3 rounded-full text-lg">
            {props.tag}
          </button>
          <button className="bg-blue-600 text-white font-med px-5 py-3 rounded-full text-lg">
            <i class="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default RightCardContent
