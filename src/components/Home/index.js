import {Component} from 'react'
import Header from '../Header'
import Stories from '../Stories'
import UserPosts from '../UserPosts'
import SearchContext from '../../context/SearchContext'
import './index.css'

class Home extends Component {
  render() {
    return (
      <SearchContext.Consumer>
        {value => {
          const {searchPosts} = value
          return (
            <div>
              <Header />
              <Stories />
              <UserPosts searchPosts={searchPosts} />
            </div>
          )
        }}
      </SearchContext.Consumer>
    )
  }
}

export default Home
