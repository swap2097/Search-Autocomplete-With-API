import { useEffect, useState } from "react"
import Suggestion from "./suggestions"

export default function App() {
  const [loading, setLoading] = useState(false)
  const [users, setUsers] = useState([])
  const [error, setError] = useState("")
  const [searchParam, setSearchParam] = useState("")
  const [showDropDown, setShowDropdown] = useState(false)
  const [filteredUsers, setFilteredUsers] = useState([])

  function handleChange(event) {
    const query = event.target.value.toLowerCase()
    setSearchParam(query)

    if (query.length > 1) {
      const filterdData = 
        users && users.length
          ? users.filter((item) => item.toLowerCase().indexOf(query) > -1)
          : []
        setFilteredUsers(filterdData)
        setShowDropdown(true)
    } else {
      setShowDropdown(false)
    }
  }

  function handleClick(event) {
    setShowDropdown(false)
    setSearchParam(event.target.innerText)
    setFilteredUsers([])
  }

  async function fetchListOfUsers() {
    try {
      setLoading(true)
      const resp = await fetch("https://dummyjson.com/users")
      const data = await resp.json()

      if (data && data.users && data.users.length) {
        setUsers(data.users.map((userItem) => userItem.firstName))
        setLoading(false)
        setError(null)
      }
    } catch(e) {
      console.log(e)
      setLoading(false)
      setError(error)
    }
  }

  useEffect(() => {
    fetchListOfUsers()
  },[])

  console.log(users, filteredUsers)

  return(
    <div>
      {loading ? (
        <h1>Loading Data! Please wait</h1>
      ) : (
        <input name="search-users" placeholder="search Users here..." value={searchParam} onChange={handleChange} type="text" />
      )}

      {showDropDown && <Suggestion handleClick={handleClick} data={filteredUsers} />}
    </div>
  )
}