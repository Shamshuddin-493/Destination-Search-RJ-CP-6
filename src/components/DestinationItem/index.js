import './index.css'

const DestinationItem = props => {
  const {destinationDestails} = props
  const {name, imgUrl} = destinationDestails

  return (
    <li>
      <li className="destination-item">
        <img src={imgUrl} alt={name} />
        <p>{name}</p>
      </li>
    </li>
  )
}

export default DestinationItem
