import React from 'react'

const Tooltip = ({name}) => {
  return (
    <div className='absolute left-full -top-4 opacity-0 tooltip transition-all duration-200 ease-in-out text-sm bg-gray-400/30 rounded px-2 py-1'>
      {name}
    </div>
  )
}

export default Tooltip
