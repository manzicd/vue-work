// ✅ BASE_URL is defined ONCE here
// If the API ever changes, you only update this one line
const BASE_URL = 'https://dummyjson.com'

// Fetches ALL posts from the API
export const getPosts = async () => {
  const res = await fetch(`${BASE_URL}/posts`)  // backtick = template literal
  const data = await res.json()                 // converts response to JS object
  return data.posts                             // returns just the posts array
}

// Fetches ONE post by its ID
export const getPost = async (id) => {
  const res = await fetch(`${BASE_URL}/posts/${id}`)
  const data = await res.json()
  return data
}
