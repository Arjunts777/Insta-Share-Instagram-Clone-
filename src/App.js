import {Component} from 'react'
import {Switch, Route, Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import Login from './components/Login'
import Home from './components/Home'
import MyProfile from './components/MyProfile'
import UserProfile from './components/UserProfile'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import SearchContext from './context/SearchContext'
import './App.css'

class App extends Component {
  state = {
    searchText: '',
    searchPosts: [],
    isSearchButtonClicked: false,
    setLoading: false,
    isFailure: false,
  }

  updateSearchText = value => {
    this.setState({searchText: value})
  }

  resetSearchButton = () => {
    this.setState({
      isSearchButtonClicked: false,
    })
  }

  setSearchButton = () => {
    this.setState({
      isSearchButtonClicked: true,
    })
  }

  resetFailure = () => {
    this.setState({isFailure: false})
  }

  setFailure = () => {
    this.setState({isFailure: true})
  }

  updateLoading = () => {
    this.setState(prevState => ({setLoading: !prevState.setLoading}))
  }

  setPostsData = updatedData => {
    this.setState({searchPosts: updatedData})
  }

  initiateSearchPostLikeApi = async (postId, likeStatus) => {
    const {searchPosts} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const likeDetails = {
      like_status: likeStatus,
    }
    const apiUrl = `https://apis.ccbp.in/insta-share/posts/${postId}/like`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'POST',
      body: JSON.stringify(likeDetails),
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    let userPostsData = searchPosts
    userPostsData = userPostsData.map(eachObject => {
      if (eachObject.postId === postId && likeStatus) {
        return {
          ...eachObject,
          message: data.message,
          likesCount: eachObject.likesCount + 1,
        }
      }
      if (eachObject.postId === postId && !likeStatus) {
        return {
          ...eachObject,
          message: data.message,
          likesCount: eachObject.likesCount - 1,
        }
      }
      return eachObject
    })
    this.setState({searchPosts: userPostsData})
  }

  render() {
    const {
      searchText,
      searchPosts,
      isSearchButtonClicked,
      setLoading,
      isFailure,
    } = this.state
    return (
      <SearchContext.Provider
        value={{
          searchText,
          isSearchButtonClicked,
          setLoading,
          isFailure,
          resetFailure: this.resetFailure,
          setFailure: this.setFailure,
          setSearchButton: this.setSearchButton,
          updateLoading: this.updateLoading,
          updateSearchText: this.updateSearchText,
          setPostsData: this.setPostsData,
          initiateSearchPostLikeApi: this.initiateSearchPostLikeApi,
          resetSearchButton: this.resetSearchButton,
          searchPosts,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/my-profile" component={MyProfile} />
          <ProtectedRoute exact path="/users/:id" component={UserProfile} />
          <Route exact path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </SearchContext.Provider>
    )
  }
}

export default App
