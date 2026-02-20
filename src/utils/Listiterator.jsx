import { Link } from 'react-router-dom'

const ListIterator = ({ list = [] }) => {
  return (
    <>
      {list.map((ele, index) => (
        <li key={index}>
          <Link to={`/${ele}`} className="cursor-pointer hover:text-yellow-500 transition-colors duration-200"
          >{ele}</Link>
        </li>
      ))}
    </>
  )
}

export default ListIterator