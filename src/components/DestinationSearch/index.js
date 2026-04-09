// Write your code here
import {Component} from 'react'
import DestinationItem from '../DestinationItem'
import './index.css'

class DestinationSearch extends Component {
  state = {searchInput: ''}

  onChangeImg = event => {
    this.setState({
      searchInput: event.target.value,
    })
    console.log(event.target.value)
  }

  render() {
    const {searchInput} = this.state
    const {destinationsList} = this.props
    const filterItem = destinationsList.filter(each =>
      each.name.toLowerCase().includes(searchInput.toLocaleLowerCase()),
    )
    return (
      <div className="container1">
        <h1 className="destination-heading">Destination Search</h1>
        <div>
          <input
            type="search"
            className="searchInput"
            placeholder="Search"
            value={searchInput}
            onChange={this.onChangeImg}
            alt="search icon"
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png"
            className="search-icon"
            alt="search icon"
          />
        </div>
        <ul className="un-list">
          {filterItem.map(eachItem => (
            <DestinationItem key={eachItem.id} itemDetails={eachItem} />
          ))}
        </ul>
      </div>
    )
  }
}

export default DestinationSearch
