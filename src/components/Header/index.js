import {useState} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {GiHamburgerMenu} from 'react-icons/gi'
import {FaSearch} from 'react-icons/fa'
import {IoCloseCircle} from 'react-icons/io5'
import SearchContext from '../../context/SearchContext'
import './index.css'

const Header = props => {
  const [isOpen, setHamburgerButton] = useState(false)
  const [searchBarVisible, setShowSearchBar] = useState(false)
  return (
    <SearchContext.Consumer>
      {value => {
        const {
          searchText,
          resetSearchButton,
          setSearchButton,
          updateLoading,
          updateSearchText,
          setPostsData,
          setFailure,
          resetFailure,
        } = value

        const showSearchBar = () => {
          setShowSearchBar(!searchBarVisible)
        }

        const changeSearchText = async event => {
          updateSearchText(event.target.value)
          resetSearchButton()
          const jwtToken = Cookies.get('jwt_token')
          const apiUrl = `https://apis.ccbp.in/insta-share/posts?search=${event.target.value}`
          const options = {
            headers: {
              Authorization: `Bearer ${jwtToken}`,
            },
            method: 'GET',
          }
          const response = await fetch(apiUrl, options)
          const data = await response.json()
          if (response.ok === true) {
            const updatedData = data.posts.map(eachPost => ({
              postId: eachPost.post_id,
              createdAt: eachPost.created_at,
              likesCount: eachPost.likes_count,
              comments: eachPost.comments,
              userId: eachPost.user_id,
              profilePic: eachPost.profile_pic,
              userName: eachPost.user_name,
              postCaption: eachPost.post_details.caption,
              postImage: eachPost.post_details.image_url,
            }))
            setPostsData(updatedData)
          }
        }

        const onClickLogout = () => {
          const {history} = props
          Cookies.remove('jwt_token')
          history.replace('/login')
        }

        const getUserSearchPosts = async () => {
          updateLoading()
          const jwtToken = Cookies.get('jwt_token')
          const apiUrl = `https://apis.ccbp.in/insta-share/posts?search=${searchText}`
          const options = {
            headers: {
              Authorization: `Bearer ${jwtToken}`,
            },
            method: 'GET',
          }
          const response = await fetch(apiUrl, options)
          const data = await response.json()
          if (response.ok === true) {
            const updatedData = data.posts.map(eachPost => ({
              postId: eachPost.post_id,
              createdAt: eachPost.created_at,
              likesCount: eachPost.likes_count,
              comments: eachPost.comments,
              userId: eachPost.user_id,
              profilePic: eachPost.profile_pic,
              userName: eachPost.user_name,
              postCaption: eachPost.post_details.caption,
              postImage: eachPost.post_details.image_url,
            }))
            updateLoading()
            setPostsData(updatedData)
            setSearchButton()
            resetFailure()
          } else {
            updateLoading()
            setFailure()
            setSearchButton()
          }
        }

        return (
          <nav className="header-container">
            <div className="large-container">
              <div className="title-div">
                <Link to="/">
                  <img
                    src="https://res.cloudinary.com/dziwdneks/image/upload/v1675419223/login_icon_ekrs85.png"
                    className="login-website-logo-image"
                    alt="website logo"
                  />
                </Link>
                <h1 className="title-heading">Insta Share</h1>
              </div>

              <div className="links-search-div">
                <div className="search-div">
                  <input
                    value={searchText}
                    onChange={changeSearchText}
                    className="searchBar"
                    type="search"
                    placeholder="Search Caption"
                  />
                  <button
                    onClick={getUserSearchPosts}
                    className="searchButton"
                    type="button"
                    testid="searchIcon"
                  >
                    <FaSearch className="searchIcon" />
                  </button>
                </div>

                <ul className="nav-bar">
                  <Link to="/" className="nav-item">
                    <li>Home</li>
                  </Link>
                  <Link to="/my-profile" className="nav-item">
                    <li>Profile</li>
                  </Link>
                </ul>
                <button
                  onClick={onClickLogout}
                  type="button"
                  className="logout-button"
                >
                  Logout
                </button>
              </div>
            </div>

            <div className="mobile-container">
              <div className="top-div">
                <div className="title-div">
                  <Link to="/">
                    <img
                      src="https://res.cloudinary.com/dziwdneks/image/upload/v1675419223/login_icon_ekrs85.png"
                      className="login-website-logo-image"
                      alt="website logo"
                    />
                  </Link>
                  <h1 className="title-heading">Insta Share</h1>
                </div>
                <button
                  onClick={() => setHamburgerButton(!isOpen)}
                  testid="hamburgerIcon"
                  className="hamburgerButton"
                  type="button"
                >
                  <GiHamburgerMenu className="hamburgerIcon" />
                </button>
              </div>

              {isOpen && (
                <div className="links-div">
                  <ul className="nav-bar">
                    <Link to="/" className="nav-item">
                      <li>Home</li>
                    </Link>
                    <Link to="/my-profile" className="nav-item">
                      <li>Profile</li>
                    </Link>
                    <li onClick={showSearchBar}>Search</li>
                  </ul>
                  <button
                    onClick={onClickLogout}
                    type="button"
                    className="logout-button"
                  >
                    Logout
                  </button>
                  <button
                    onClick={() => setHamburgerButton(!isOpen)}
                    type="button"
                    className="hamburgerButton"
                  >
                    <IoCloseCircle className="hamburgerIcon" />
                  </button>
                </div>
              )}

              {searchBarVisible && (
                <div className="search-div">
                  <input
                    value={searchText}
                    onChange={changeSearchText}
                    className="searchBar"
                    type="search"
                    placeholder="Search Caption"
                  />
                  <button
                    onClick={getUserSearchPosts}
                    className="searchButton"
                    type="button"
                    testid="searchIcon"
                  >
                    <FaSearch className="searchIcon" />
                  </button>
                </div>
              )}
            </div>
          </nav>
        )
      }}
    </SearchContext.Consumer>
  )
}

export default withRouter(Header)
