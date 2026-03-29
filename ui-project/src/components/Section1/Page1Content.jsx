import React from 'react'
import RightContent from './RightContent'
import LeftText from './LeftText'
const Page1Content = (props) => {
  return (
    <div className='py-10 flex item-center gap-5 h-[90vh]  px-18'>
      <LeftText/>
      <RightContent users={props.users}/>
    </div>
  )
}

export default Page1Content
