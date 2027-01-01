import React from 'react'
import parse from 'html-react-parser';

const Heading = ({className, text, variant='h3'}) => {
    const Tag = variant || 'h3';
  return (
    <Tag className = {className}>{parse(text)}</Tag>
  )
}

export default Heading