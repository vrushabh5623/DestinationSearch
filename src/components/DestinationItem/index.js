// Write your code here
import './index.css'

const DestinationItem = props => {
  const {itemDetails} = props
  const {name, imgUrl} = itemDetails
  return (
    <li className="list-item">
      <img src={imgUrl} alt={name} className="img" />
      <p className="head">{name}</p>
    </li>
  )
}

export default DestinationItem
