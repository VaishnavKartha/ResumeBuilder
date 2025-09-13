import React from 'react'

const EducationData = ({ index }) => {
  return (
    <div className='p-4 border rounded-md'>
      <h2 className='font-semibold mb-2'>Education #{index + 1}</h2>
      <input type='text' placeholder='Degree' className='border p-2 w-full mb-2 rounded-md' />
      <input type='text' placeholder='Institution' className='border p-2 w-full mb-2 rounded-md' />
      <input type='text' placeholder='Year' className='border p-2 w-full rounded-md' />
    </div>
  );
};

export default EducationData;
